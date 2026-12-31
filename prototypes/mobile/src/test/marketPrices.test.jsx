import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { initializeDemoData } from "../data/initializeDemoData.js";
import MarketPrices from "../features/market-prices/pages/MarketPrices.jsx";

describe("Market Prices & Basic Comparison (PROTO-019 / P-11)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
  });

  it("displays all synthetic price records with distinct price types and provenance", () => {
    render(
      <MemoryRouter>
        <MarketPrices />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Market Prices" })).toBeInTheDocument();
    expect(screen.getByText(/6 of 6 synthetic records/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Market-observed/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Listing \(asking\)/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Completed order/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Regional Market Desk/i).length).toBeGreaterThan(0);
  });

  it("compares White Teff across distinct types and flags insufficient data for Maize", () => {
    render(
      <MemoryRouter>
        <MarketPrices />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: "White Teff" }));
    expect(screen.getByRole("heading", { name: "Compare: White Teff" })).toBeInTheDocument();
    expect(screen.getByText(/3 records · price types are never combined/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Maize" }));
    expect(screen.getByRole("heading", { name: "Compare: Maize" })).toBeInTheDocument();
    expect(screen.getByText(/Insufficient comparison data/i)).toBeInTheDocument();
  });
});
