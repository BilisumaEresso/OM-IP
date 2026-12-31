import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider, ConnectivityProvider } from "../app/providers.jsx";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { messageRepository } from "../data/repositories/message.repository.js";
import ConversationDetails from "../features/messages/pages/ConversationDetails.jsx";
import Conversations from "../features/messages/pages/Conversations.jsx";

function renderMessages(initialPath = "/farmer/messages") {
  return render(
    <AuthProvider>
      <ConnectivityProvider>
        <MemoryRouter initialEntries={[initialPath]}>
          <Routes>
            <Route path="/farmer/messages" element={<Conversations />} />
            <Route path="/farmer/messages/:conversationId" element={<ConversationDetails />} />
            <Route path="/buyer/messages" element={<Conversations />} />
            <Route path="/buyer/messages/:conversationId" element={<ConversationDetails />} />
          </Routes>
        </MemoryRouter>
      </ConnectivityProvider>
    </AuthProvider>
  );
}

describe("Shared Messaging (PROTO-018)", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDemoData({ forceReset: true });
  });

  it("lists farmer conversations with linked listing context and simulated disclosure", () => {
    authRepository.signInByUserId("demo-farmer-01");
    renderMessages("/farmer/messages");

    expect(screen.getByRole("heading", { name: "Messages" })).toBeInTheDocument();
    expect(screen.getByText(/2 conversations/i)).toBeInTheDocument();
    expect(screen.getByText("Hanna Girma")).toBeInTheDocument();
    expect(screen.getByText(/Re: Red Onion/i)).toBeInTheDocument();
    expect(screen.getByText(/Simulated messaging/i)).toBeInTheDocument();
  });

  it("sends a new message persisted locally and shows phone fallback notice", () => {
    const beforeCount = messageRepository.getAll().length;
    authRepository.signInByUserId("demo-buyer-01");
    renderMessages("/buyer/messages/conv-001");

    expect(screen.getByText(/Phone fallback/i)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Write a message/i), {
      target: { value: "We will arrive at 9 AM with a truck." }
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("We will arrive at 9 AM with a truck.")).toBeInTheDocument();
    expect(messageRepository.getAll().length).toBe(beforeCount + 1);
  });
});
