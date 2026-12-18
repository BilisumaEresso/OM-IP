import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import BottomNavigation from "../components/layout/BottomNavigation.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { ACCOUNT_STATUSES, ORDER_STATUSES, ROLES } from "../lib/constants.js";

describe("mobile reusable UI primitives and navigation shell", () => {
  it("renders accessible input labels and validation errors", () => {
    render(<Input label="Quantity (Kuntal)" error="Requested quantity is below minimum." />);
    const input = screen.getByLabelText("Quantity (Kuntal)");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Requested quantity is below minimum.");
  });

  it("renders status badges with explicit text labels", () => {
    render(
      <>
        <StatusBadge status={ACCOUNT_STATUSES.PENDING} />
        <StatusBadge status={ORDER_STATUSES.CHANGES_PROPOSED} />
      </>
    );
    expect(screen.getByText("Pending approval")).toBeInTheDocument();
    expect(screen.getByText("Changes proposed")).toBeInTheDocument();
  });

  it("renders white docked bottom navigation without language controls", () => {
    render(
      <MemoryRouter>
        <BottomNavigation role={ROLES.FARMER} />
        <BottomNavigation role={ROLES.BUYER} />
      </MemoryRouter>
    );
    expect(screen.getByRole("navigation", { name: "farmer mobile navigation" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "buyer mobile navigation" })).toBeInTheDocument();
    expect(screen.getByText("Listings")).toBeInTheDocument();
    expect(screen.getByText("Browse")).toBeInTheDocument();
    expect(screen.queryByText(/Amharic|Oromo/i)).not.toBeInTheDocument();
  });

  it("supports disabled and loading states on Button", () => {
    render(<Button loading>Submit</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    expect(btn).toHaveTextContent("Working...");
  });
});
