import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider, ConnectivityProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { listingRepository } from "../data/repositories/listing.repository.js";
import CreateListing from "../features/farmer/pages/CreateListing.jsx";
import EditListing from "../features/farmer/pages/EditListing.jsx";
import MyListings from "../features/farmer/pages/MyListings.jsx";

function renderFarmerRoutes(initialPath = "/farmer/listings") {
  return render(
    <AuthProvider>
      <ConnectivityProvider>
        <MemoryRouter initialEntries={[initialPath]}>
          <Routes>
            <Route path="/farmer/listings" element={<MyListings />} />
            <Route path="/farmer/drafts" element={<MyListings />} />
            <Route path="/farmer/listings/new" element={<CreateListing />} />
            <Route path="/farmer/listings/:listingId/edit" element={<EditListing />} />
          </Routes>
        </MemoryRouter>
      </ConnectivityProvider>
    </AuthProvider>
  );
}

describe("Farmer Listings CRUD & Drafts (PROTO-013)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
    authRepository.signInByUserId("demo-farmer-01");
  });

  it("displays farmer listing tabs with accurate counts and opens drafts tab on /farmer/drafts", () => {
    renderFarmerRoutes("/farmer/drafts");

    expect(screen.getByRole("tab", { name: /All\s*\(3\)/ })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Available\s*\(2\)/ })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Drafts\s*\(1\)/ })).toBeInTheDocument();
    expect(screen.getByText("Maize")).toBeInTheDocument();
    expect(screen.getByText(/Local draft — not yet published/i)).toBeInTheDocument();
  });

  it("publishes a local draft and deletes a listing via confirmation dialog", () => {
    renderFarmerRoutes("/farmer/drafts");

    fireEvent.click(screen.getByRole("button", { name: /Publish/i }));
    const updated = listingRepository.getById("listing-005");
    expect(updated.status).toBe("available");
    expect(updated.isLocalDraft).toBe(false);

    fireEvent.click(screen.getByRole("tab", { name: /All\s*\(3\)/ }));
    fireEvent.click(screen.getByRole("button", { name: "Delete Maize" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    expect(listingRepository.getById("listing-005")).toBeNull();
  });

  it("validates required listing inputs and creates a new draft listing", () => {
    renderFarmerRoutes("/farmer/listings/new");

    // Submit empty -> validation errors appear
    fireEvent.click(screen.getByRole("button", { name: /Publish listing/i }));
    expect(screen.getByText(/Available quantity must be greater than 0/i)).toBeInTheDocument();
    expect(screen.getByText(/Asking price must be greater than 0 ETB/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Available \(Kuntal/i), { target: { value: "50" } });
    fireEvent.change(screen.getByLabelText(/Min order/i), { target: { value: "10" } });
    fireEvent.change(screen.getByLabelText(/Asking price/i), { target: { value: "11500" } });
    fireEvent.click(screen.getByRole("button", { name: /Save as draft/i }));

    const drafts = listingRepository.getAll().filter((item) => item.isLocalDraft);
    expect(drafts.length).toBe(2);
    expect(drafts[0].askingPriceETB).toBe(11500);
    expect(drafts[0].syncStatus).toBe("waiting_to_sync");
  });

  it("edits an existing owned listing and persists changes", () => {
    renderFarmerRoutes("/farmer/listings/listing-001/edit");

    const priceInput = screen.getByLabelText(/Asking price/i);
    expect(priceInput).toHaveValue(11400);

    fireEvent.change(priceInput, { target: { value: "11800" } });
    fireEvent.click(screen.getByRole("button", { name: /Save & publish/i }));

    expect(listingRepository.getById("listing-001").askingPriceETB).toBe(11800);
  });
});
