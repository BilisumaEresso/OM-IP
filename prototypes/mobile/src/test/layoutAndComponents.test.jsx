import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Package } from "lucide-react";
import { AuthProvider, ConnectivityProvider } from "../app/providers.jsx";
import AppRoutes from "../app/routes.jsx";
import {
  Card,
  Chip,
  DisclosureBanner,
  FilterChipBar,
  PriceTypeChip,
  SearchBar,
  SectionHeader,
  StatTile,
  StatusBadge,
  Tabs,
  Textarea,
  Toast
} from "../components/ui/index.js";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { DEMO_DISCLOSURES, LISTING_STATUSES, PRICE_TYPES } from "../lib/constants.js";

function renderShell(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ConnectivityProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ConnectivityProvider>
    </MemoryRouter>
  );
}

describe("Stitch layout shell (header, drawer, bottom tabs, role theming)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    initializeDemoData();
    window.localStorage.setItem("omishgo_mobile_onboarding_seen", "true");
  });

  it("renders role-colored Farmer shell, unread notifications count, drawer navigation, offline toggle, and sign out", () => {
    renderShell(["/"]);
    fireEvent.click(screen.getByRole("button", { name: /Enter as Demo Farmer/i }));

    expect(screen.getByRole("heading", { name: "Farmer Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Notifications, 1 unread" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");

    // Open slide-over drawer via hamburger menu
    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    const drawer = screen.getByRole("dialog", { name: "Farmer navigation drawer" });
    expect(drawer).toBeInTheDocument();
    expect(drawer).toHaveTextContent("Abebe Tadesse");
    expect(drawer).toHaveTextContent("Offline Drafts");
    expect(drawer).toHaveTextContent("Market Prices");
    // English-only prototype: no language picker in drawer
    expect(drawer).not.toHaveTextContent(/Amharic|Afaan Oromo/i);

    // Toggle offline mode directly from drawer
    fireEvent.click(screen.getByRole("button", { name: /Offline Simulation/i }));
    expect(screen.getByText(/Offline simulation active/i)).toBeInTheDocument();

    // Sign out clears session back to Welcome screen
    fireEvent.click(screen.getByRole("button", { name: "Sign Out" }));
    expect(screen.getByRole("heading", { name: "OmishGo" })).toBeInTheDocument();
  });

  it("shows back navigation on Buyer subpages and omits out-of-scope Saved tab", () => {
    renderShell(["/"]);
    fireEvent.click(screen.getByRole("button", { name: /Enter as Demo Eligible Buyer/i }));

    expect(screen.getByRole("heading", { name: "Find Produce" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    const buyerDrawer = screen.getByRole("dialog", { name: "Eligible Buyer navigation drawer" });
    expect(buyerDrawer).not.toHaveTextContent("Saved");

    fireEvent.click(screen.getByRole("link", { name: "Market Prices" }));
    expect(screen.getByRole("button", { name: "Back to Buyer Home" })).toBeInTheDocument();
  });

  it("allows closing the drawer via Escape key and confirming demo reset", () => {
    renderShell(["/"]);
    fireEvent.click(screen.getByRole("button", { name: /Enter as Demo Farmer/i }));

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    expect(screen.getByRole("dialog", { name: "Farmer navigation drawer" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Farmer navigation drawer" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Reset Demo Data" }));
    expect(screen.getByRole("dialog", { name: "Reset synthetic demo data?" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset demo data" }));
    expect(screen.getByRole("heading", { name: "OmishGo" })).toBeInTheDocument();
  });
});

describe("Stitch reusable UI component library", () => {
  it("renders distinct price type chips and offline draft sync badges", () => {
    render(
      <>
        <PriceTypeChip priceType={PRICE_TYPES.MARKET_OBSERVED} />
        <PriceTypeChip priceType={PRICE_TYPES.ASKING} />
        <PriceTypeChip priceType={PRICE_TYPES.COMPLETED_ORDER} />
        <StatusBadge status={LISTING_STATUSES.DRAFT} />
        <StatusBadge status="waiting_to_sync" />
      </>
    );

    expect(screen.getByText("Market-observed")).toBeInTheDocument();
    expect(screen.getByText("Listing (asking)")).toBeInTheDocument();
    expect(screen.getByText("Completed order")).toBeInTheDocument();
    expect(screen.getByText("Draft, not yet published")).toBeInTheDocument();
    expect(screen.getByText("Waiting to sync")).toBeInTheDocument();
  });

  it("supports Tabs keyboard/click switching and FilterChipBar selection", () => {
    function Harness() {
      const [tab, setTab] = useState("published");
      const [crop, setCrop] = useState("White Teff");
      return (
        <div>
          <FilterChipBar
            ariaLabel="Crop filters"
            options={["White Teff", "Red Onion"]}
            value={crop}
            onChange={setCrop}
          />
          <Tabs
            ariaLabel="Listings views"
            activeKey={tab}
            onChange={setTab}
            items={[
              { key: "published", label: "My listings", count: 2 },
              { key: "drafts", label: "My drafts", count: 1 }
            ]}
          >
            <p>Active view: {tab} • {crop}</p>
          </Tabs>
        </div>
      );
    }

    render(<Harness />);
    expect(screen.getByRole("button", { name: "White Teff" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Red Onion" }));
    expect(screen.getByRole("button", { name: "Red Onion" })).toHaveAttribute("aria-pressed", "true");

    const draftsTab = screen.getByRole("tab", { name: /My drafts/i });
    fireEvent.click(draftsTab);
    expect(draftsTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Active view: drafts • Red Onion");

    fireEvent.keyDown(draftsTab, { key: "ArrowLeft" });
    expect(screen.getByRole("tab", { name: /My listings/i })).toHaveAttribute("aria-selected", "true");
  });

  it("handles SearchBar clear/filter actions, removable Chip, Textarea validation, Toast, and StatTile", () => {
    const onRemove = vi.fn();
    const onOpenFilters = vi.fn();
    const onDismiss = vi.fn();

    function SearchHarness() {
      const [query, setQuery] = useState("Teff");
      return (
        <SearchBar
          value={query}
          onChange={setQuery}
          onOpenFilters={onOpenFilters}
          activeFilterCount={2}
        />
      );
    }

    render(
      <MemoryRouter>
        <SearchHarness />
        <Chip label="East Shewa" removable onRemove={onRemove} />
        <Textarea label="Order notes" error="Please specify pickup details." />
        <Toast variant="success" message="Saved locally as draft." onDismiss={onDismiss} />
        <SectionHeader title="Summary" actionLabel="View all" actionTo="/farmer/listings" />
        <Card variant="farmer">
          <StatTile label="Active listings" value={4} icon={Package} tone="farmer" to="/farmer/listings" />
        </Card>
        <DisclosureBanner text={DEMO_DISCLOSURES.DIRECT_PAYMENT} />
      </MemoryRouter>
    );

    expect(screen.getByDisplayValue("Teff")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByRole("searchbox")).toHaveValue("");

    fireEvent.click(screen.getByRole("button", { name: "Open filters (2 active)" }));
    expect(onOpenFilters).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Remove East Shewa filter" }));
    expect(onRemove).toHaveBeenCalledTimes(1);

    const textarea = screen.getByLabelText("Order notes");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Please specify pickup details.");

    expect(screen.getByRole("status")).toHaveTextContent("Saved locally as draft.");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notice" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    expect(screen.getByRole("heading", { name: "Summary" })).toBeInTheDocument();
    expect(screen.getByText("Active listings")).toBeInTheDocument();
    expect(screen.getByText(DEMO_DISCLOSURES.DIRECT_PAYMENT)).toBeInTheDocument();
  });
});
