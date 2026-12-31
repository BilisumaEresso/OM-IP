import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { notificationRepository } from "../data/repositories/notification.repository.js";
import Notifications from "../features/notifications/pages/Notifications.jsx";

describe("Shared Notifications Feed (PROTO-020)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
    authRepository.signInByUserId("demo-farmer-01");
  });

  it("renders recipient notifications with unread count and simulated disclosure", () => {
    render(
      <AuthProvider>
        <MemoryRouter>
          <Notifications />
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByRole("heading", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.getByText(/1 unread of 2 total/i)).toBeInTheDocument();
    expect(screen.getByText("New order request")).toBeInTheDocument();
    expect(screen.getByText("Account approved")).toBeInTheDocument();
    expect(screen.getByText(/Simulated notifications/i)).toBeInTheDocument();
  });

  it("marks unread notifications as read and updates localStorage", () => {
    render(
      <AuthProvider>
        <MemoryRouter>
          <Notifications />
        </MemoryRouter>
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Mark all read/i }));
    expect(screen.getByText(/0 unread of 2 total/i)).toBeInTheDocument();
    expect(notificationRepository.getById("notification-001").readStatus).toBe(true);

    fireEvent.click(screen.getByRole("tab", { name: /Unread\s*\(0\)/ }));
    expect(screen.getByText(/You're all caught up/i)).toBeInTheDocument();
  });
});
