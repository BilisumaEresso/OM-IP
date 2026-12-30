import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import FarmerDashboard from "../features/farmer/pages/FarmerDashboard.jsx";

describe("FarmerDashboard (PROTO-012)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
    authRepository.signInByUserId("demo-farmer-01");
  });

  it("renders greeting, KPI counts, and primary listing CTA for the active farmer", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/farmer"]}>
          <FarmerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByText(/Welcome, Abebe/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /New listing/i })).toHaveAttribute(
      "href",
      "/farmer/listings/new"
    );

    // KPI counts from synthetic seed data for demo-farmer-01:
    // active listings: 2 (listing-001 White Teff, listing-002 Red Onion) = 105 Kuntal
    // pending orders: 3 (ORD-1048, ORD-1052, ORD-1039)
    // local drafts: 1 (listing-005 Maize)
    // unread incoming messages: 0
    expect(screen.getByText("105 Kuntal available")).toBeInTheDocument();
    expect(screen.getByText("Active listings")).toBeInTheDocument();
    expect(screen.getByText("Order requests")).toBeInTheDocument();
    expect(screen.getByText("Local drafts")).toBeInTheDocument();
  });

  it("shows standardized Kuntal and ETB formatting plus MVP scope disclaimers", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/farmer"]}>
          <FarmerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getAllByText(/11,400 ETB \/ Kuntal/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/ORD-1052/)).toBeInTheDocument();
    expect(
      screen.getByText(/not a completed sale until terms are agreed directly/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Demo & MVP boundary/i)).toBeInTheDocument();
  });

  it("renders distinct market price type chips without conflating price types", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/farmer"]}>
          <FarmerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getAllByText(/Market-observed/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Asking/i).length).toBeGreaterThan(0);
  });
});
