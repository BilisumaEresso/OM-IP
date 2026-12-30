import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { orderRepository } from "../data/repositories/order.repository.js";
import BuyerOrders from "../features/orders/pages/BuyerOrders.jsx";
import FarmerOrders from "../features/orders/pages/FarmerOrders.jsx";
import OrderDetails from "../features/orders/pages/OrderDetails.jsx";

function renderOrderRoutes(initialPath) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/farmer/orders" element={<FarmerOrders />} />
          <Route path="/farmer/orders/:orderId" element={<OrderDetails />} />
          <Route path="/buyer/orders" element={<BuyerOrders />} />
          <Route path="/buyer/orders/:orderId" element={<OrderDetails />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe("Orders & Response Workflows (PROTO-014 & PROTO-017)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
  });

  it("shows farmer order requests and allows accepting a requested order (BR-09)", () => {
    authRepository.signInByUserId("demo-farmer-01");
    renderOrderRoutes("/farmer/orders");

    expect(screen.getByRole("tab", { name: /All\s*\(3\)/ })).toBeInTheDocument();
    expect(screen.getAllByText(/not a completed sale/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/ORD-1052/)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/ORD-1052/));
    fireEvent.click(screen.getByRole("button", { name: /Accept request/i }));

    const updated = orderRepository.getById("ORD-1052");
    expect(updated.status).toBe("accepted");
    expect(updated.agreedPriceETB).toBe(11400);
  });

  it("lets a farmer propose updated price and pickup date on a requested order", () => {
    authRepository.signInByUserId("demo-farmer-01");
    renderOrderRoutes("/farmer/orders/ORD-1048");

    fireEvent.click(screen.getByRole("button", { name: /Propose changes/i }));
    fireEvent.change(screen.getByLabelText(/Proposed price/i), { target: { value: "4700" } });
    fireEvent.click(screen.getByRole("button", { name: /Send updated proposal/i }));

    const updated = orderRepository.getById("ORD-1048");
    expect(updated.status).toBe("changes_proposed");
    expect(updated.proposedPriceETB).toBe(4700);
  });

  it("lets a buyer view orders and withdraw an open request", () => {
    authRepository.signInByUserId("demo-buyer-01");
    renderOrderRoutes("/buyer/orders");

    expect(screen.getByRole("tab", { name: /All\s*\(3\)/ })).toBeInTheDocument();
    expect(screen.getByText(/Direct payment & transport/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/ORD-1048/));
    fireEvent.click(screen.getByRole("button", { name: /Withdraw request/i }));

    expect(orderRepository.getById("ORD-1048").status).toBe("withdrawn");
  });
});
