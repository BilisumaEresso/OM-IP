import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { orderRepository } from "../data/repositories/order.repository.js";
import ListingDetails from "../features/buyer/pages/ListingDetails.jsx";

function renderDetails(listingId = "listing-001") {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[`/buyer/listings/${listingId}`]}>
        <Routes>
          <Route path="/buyer/listings/:listingId" element={<ListingDetails />} />
          <Route path="/buyer/orders/:orderId" element={<div>Order details redirect ok</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe("ListingDetails & Quantity-Validated Order Request (PROTO-016)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
    authRepository.signInByUserId("demo-buyer-01");
  });

  it("blocks unpublished local drafts from buyer access", () => {
    renderDetails("listing-005");
    expect(screen.getByText(/Listing unavailable/i)).toBeInTheDocument();
  });

  it("rejects quantities below platform min (P-08), below farmer min (P-09), and above stock (P-10)", () => {
    // listing-001 White Teff: platformMin=5, farmerMin=10, available=45
    renderDetails("listing-001");
    const qtyInput = screen.getByLabelText(/Requested quantity/i);

    fireEvent.change(qtyInput, { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit order request/i }));
    expect(screen.getByText(/below the platform minimum of 5/i)).toBeInTheDocument();

    fireEvent.change(qtyInput, { target: { value: "8" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit order request/i }));
    expect(screen.getByText(/below the farmer minimum of 10/i)).toBeInTheDocument();

    fireEvent.change(qtyInput, { target: { value: "50" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit order request/i }));
    expect(screen.getByText(/exceeds the available 45/i)).toBeInTheDocument();
  });

  it("creates a valid order request (P-07) with requested status and direct-payment disclosures", () => {
    const beforeCount = orderRepository.getAll().length;
    renderDetails("listing-001");

    expect(screen.getByText(/not a completed sale/i)).toBeInTheDocument();
    expect(screen.getByText(/Direct payment & manual transport/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Requested quantity/i), { target: { value: "12" } });
    fireEvent.change(screen.getByLabelText(/Destination/i), { target: { value: "Adama Central" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit order request/i }));

    expect(screen.getByText("Order details redirect ok")).toBeInTheDocument();
    const after = orderRepository.getAll();
    expect(after.length).toBe(beforeCount + 1);
    expect(after[0].status).toBe("requested");
    expect(after[0].requestedQuantity).toBe(12);
    expect(after[0].transport.destination).toBe("Adama Central");
  });
});
