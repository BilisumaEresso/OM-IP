import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider, ConnectivityProvider } from "../app/providers.jsx";
import AppRoutes from "../app/routes.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { userRepository } from "../data/repositories/user.repository.js";

function renderApp(initialEntries = ["/"]) {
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

describe("M2 onboarding, authentication, pending approval, and profile flows", () => {
  beforeEach(() => {
    window.localStorage.clear();
    initializeDemoData();
    window.localStorage.setItem("omishgo_mobile_onboarding_seen", "true");
  });

  it("blocks unauthenticated and pending users from farmer/buyer routes (BR-01, BR-03)", () => {
    renderApp(["/farmer"]);
    expect(screen.getByRole("heading", { name: "Log in to OmishGo" })).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Kifle Daba/i));
    fireEvent.click(screen.getByRole("button", { name: "Log in" }));
    expect(screen.getByRole("heading", { name: "Your account is under review" })).toBeInTheDocument();
  });

  it("supports role selection -> registration -> pending status -> simulated admin approval", () => {
    renderApp(["/role-select"]);

    fireEvent.click(screen.getByRole("radio", { name: /Eligible Buyer/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue as Eligible Buyer/i }));
    expect(screen.getByRole("heading", { name: "Create account" })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Meron Tadesse" } });
    fireEvent.change(screen.getByLabelText("Synthetic demo handle"), { target: { value: "DEMO-BUY-77" } });
    fireEvent.change(screen.getByLabelText("Business / Organization name"), {
      target: { value: "Adama Agro Wholesale" }
    });
    fireEvent.change(screen.getByLabelText("Demo password"), { target: { value: "secret1234" } });
    fireEvent.click(screen.getByRole("button", { name: "Attach" }));
    fireEvent.click(screen.getByRole("button", { name: "Submit registration" }));

    expect(screen.getByRole("heading", { name: "Your account is under review" })).toBeInTheDocument();
    const created = userRepository.getAll().find((u) => u.demoHandle === "DEMO-BUY-77");
    expect(created).toBeTruthy();
    expect(created.status).toBe("pending_approval");
    expect(created.password).toBeUndefined();

    fireEvent.click(screen.getByRole("button", { name: "Simulate Approval" }));
    expect(screen.getByRole("heading", { name: "Your account is approved" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Continue to Eligible Buyer Workspace/i }));
    expect(screen.getByRole("heading", { name: "Find Produce" })).toBeInTheDocument();
  });

  it("prevents cross-role navigation and lets an approved farmer update profile", () => {
    renderApp(["/"]);
    fireEvent.click(screen.getByRole("button", { name: /Enter as Demo Farmer/i }));
    expect(screen.getByRole("heading", { name: "Farmer Dashboard" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Profile" }));
    expect(screen.getByRole("heading", { name: "Profile & Settings" })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Abebe Tadesse (Demo)" } });
    fireEvent.click(screen.getByRole("button", { name: "Save profile changes" }));
    expect(screen.getByText("Demo profile updated locally.")).toBeInTheDocument();
    expect(screen.getByText("Abebe Tadesse (Demo)")).toBeInTheDocument();
  });

  it("renders Help & FAQ with direct payment and manual transport disclosures", () => {
    renderApp(["/help"]);
    expect(screen.getByRole("heading", { name: "Help & FAQ" })).toBeInTheDocument();
    expect(screen.getByText(/Payment is arranged and settled directly/i)).toBeInTheDocument();
    expect(screen.getByText(/coordinate transport manually/i)).toBeInTheDocument();
  });

  it("blocks cross-role route access and rejects duplicate demo handles (BR-15, UC-01)", () => {
    const { unmount } = renderApp(["/"]);
    fireEvent.click(screen.getByRole("button", { name: /Enter as Demo Farmer/i }));
    expect(screen.getByRole("heading", { name: "Farmer Dashboard" })).toBeInTheDocument();
    unmount();

    // Authenticated Farmer visiting /buyer is redirected back to /farmer
    const crossRole = renderApp(["/buyer"]);
    expect(screen.getByRole("heading", { name: "Farmer Dashboard" })).toBeInTheDocument();
    crossRole.unmount();

    // Duplicate handle registration is rejected cleanly
    renderApp(["/register?role=farmer"]);
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Another Farmer" } });
    fireEvent.change(screen.getByLabelText("Synthetic demo handle"), { target: { value: "DEMO-FRM-01" } });
    fireEvent.change(screen.getByLabelText("Demo password"), { target: { value: "secret1234" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit registration" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/already exists/i);
  });

  it("shows Splash -> 3 Onboarding slides -> Welcome on first launch", () => {
    window.localStorage.removeItem("omishgo_mobile_onboarding_seen");
    renderApp(["/"]);

    expect(screen.getByText(/Loading workspace/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Loading workspace/i));

    expect(screen.getByRole("heading", { name: "Sell Your Harvest Directly" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByRole("heading", { name: "Browse Fresh from the Farm" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByRole("heading", { name: "Direct Orders, Clear Prices" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Get Started" }));

    expect(screen.getByRole("button", { name: /Enter as Demo Farmer/i })).toBeInTheDocument();
    expect(window.localStorage.getItem("omishgo_mobile_onboarding_seen")).toBe("true");
  });
});
