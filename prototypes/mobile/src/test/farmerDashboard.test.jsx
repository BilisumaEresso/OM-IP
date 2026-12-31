import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { orderRepository } from "../data/repositories/order.repository.js";
import FarmerDashboard from "../features/farmer/pages/FarmerDashboard.jsx";

describe("FarmerDashboard — Stitch Layout (PROTO-012)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
    authRepository.signInByUserId("demo-farmer-01");
  });

  it("renders Stitch Producer Operations hero, fulfillment cards, and + List Harvest CTA", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/farmer"]}>
          <FarmerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByRole("heading", { name: "Farmer Dashboard" })).toBeInTheDocument();
    expect(screen.getByText(/Producer Operations/i)).toBeInTheDocument();
    // Matches MONTHLY_SALES_TREND sum: 14K + 28K + 22K + 45K + 34K + 52K = 195,000 ETB
    expect(screen.getByText("195,000 ETB")).toBeInTheDocument();
    expect(screen.getByText(/105 Kuntal · 2 listings/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /\+ List Harvest/i })).toHaveAttribute(
      "href",
      "/farmer/listings/new"
    );
    expect(screen.getByText("Pending requests")).toBeInTheDocument();
    expect(screen.getByText("Accepted / Closed")).toBeInTheDocument();
  });

  it("renders High Wholesale Demand, Monthly Sales Trend, Active produce grid, Offline drafts, and FAB", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/farmer"]}>
          <FarmerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByText("High Wholesale Demand")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /List Harvest Now/i })).toHaveAttribute(
      "href",
      "/farmer/listings/new"
    );
    expect(screen.getByText("Monthly Sales Trend")).toBeInTheDocument();
    expect(screen.getByText("52K")).toBeInTheDocument();
    expect(screen.getByText("Active produce")).toBeInTheDocument();
    expect(screen.getAllByText(/11,400 ETB \/ Kuntal/i).length).toBeGreaterThan(0);
    expect(screen.getByText("Offline drafts")).toBeInTheDocument();
    expect(screen.getByText("Waiting to sync")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Create new listing" })).toHaveAttribute(
      "href",
      "/farmer/listings/new"
    );
  });

  it("supports quick Accept on an open order request card", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/farmer"]}>
          <FarmerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    const acceptButtons = screen.getAllByRole("button", { name: "Accept" });
    fireEvent.click(acceptButtons[0]);

    expect(orderRepository.getById("ORD-1052").status).toBe("accepted");
    expect(screen.getByText(/Accepted ORD-1052/i)).toBeInTheDocument();
  });
});
