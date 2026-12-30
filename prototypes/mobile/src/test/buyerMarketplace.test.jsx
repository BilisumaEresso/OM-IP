import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import BuyerDashboard from "../features/buyer/pages/BuyerDashboard.jsx";
import Marketplace from "../features/buyer/pages/Marketplace.jsx";

describe("Buyer Home & Marketplace (PROTO-015)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
    authRepository.signInByUserId("demo-buyer-01");
  });

  it("renders buyer greeting, KPI counts, and excludes local drafts from featured listings", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/buyer"]}>
          <BuyerDashboard />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByRole("heading", { name: "Find Produce" })).toBeInTheDocument();
    expect(screen.getByText(/Welcome, Hanna/i)).toBeInTheDocument();
    // 4 published listings (45+60+60+30 = 195 Kuntal); Maize draft is excluded!
    expect(screen.getByText("195 Kuntal available")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Maize" })).not.toBeInTheDocument();
    expect(screen.getByText(/Demo & MVP boundary/i)).toBeInTheDocument();
  });

  it("filters marketplace listings by search, crop, and location while hiding local drafts", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/buyer/marketplace"]}>
          <Marketplace />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByText(/4 of 4 available bulk listings/i)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Maize" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "White Teff" }));
    expect(screen.getByText(/1 of 4 available bulk listings/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "White Teff" })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Location"), { target: { value: "Ziway, East Shewa" } });
    expect(screen.getByText(/No listings match your filters/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Clear filters/i }));
    expect(screen.getByText(/4 of 4 available bulk listings/i)).toBeInTheDocument();
  });
});
