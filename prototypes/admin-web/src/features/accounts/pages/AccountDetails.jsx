import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { userRepository } from "../../../data/repositories/user.repository.js";
import { useAccounts } from "../../../hooks/useAccounts.js";
import {
  ACCOUNT_STATUS_LABELS,
  ACCOUNT_STATUSES,
  ROLE_LABELS
} from "../../../lib/constants.js";
import { formatDate } from "../../../lib/formatters.js";

export default function AccountDetails() {
  const { accountId } = useParams();
  const navigate = useNavigate();
  const { accounts } = useAccounts();
  const account = accounts.find((candidate) => candidate.id === accountId);
  const [reviewNote, setReviewNote] = useState("");
  const [error, setError] = useState("");

  if (!account) {
    return (
      <main className="admin-account-review-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
        <Link className="inline-flex min-h-10 w-fit items-center gap-2 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] font-semibold tracking-[0.1px] text-slate-900" to="/accounts/pending">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          Back to queue
        </Link>
        <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">Account not found</h1>
      </main>
    );
  }

  const isPending = account.status === ACCOUNT_STATUSES.PENDING;
  const roleLabel = ROLE_LABELS[account.role] ?? account.role;
  const statusLabel = ACCOUNT_STATUS_LABELS[account.status] ?? account.status;

  function saveDecision(status) {
    if (status === ACCOUNT_STATUSES.REJECTED && !reviewNote.trim()) {
      setError("A review note is required to reject an account.");
      return;
    }

    userRepository.update(account.id, {
      status,
      reviewNote: reviewNote.trim() || undefined,
      reviewedAt: new Date().toISOString()
    });
    navigate("/accounts/pending");
  }

  return (
    <main className="admin-account-review-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header className="flex items-center justify-between gap-4 max-[600px]:items-start">
        <div className="flex items-center gap-4 max-[600px]:items-start">
          <Link className="inline-flex min-h-10 items-center gap-2 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] font-semibold tracking-[0.1px] text-slate-900" to="/accounts/pending">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span>Back to queue</span>
          </Link>
          <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">{account.displayName}</h1>
        </div>
        <span className="rounded-full bg-[#fef3c7] px-4 py-1 text-xs font-semibold leading-4 tracking-[0.2px] text-[#b45309]">{statusLabel}</span>
      </header>

      <div className="grid grid-cols-2 items-start gap-6 max-[800px]:grid-cols-1">
        <section className="flex flex-col gap-4 rounded-[16px] border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="text-[18px] font-semibold leading-6 tracking-[-0.1px] text-slate-900">Profile &amp; submitted documents</h2>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between gap-4 border-b border-slate-100 py-2">
              <span className="text-[13px] leading-5 tracking-[0.1px] text-slate-600">Role</span>
              <span className={`text-[14px] font-semibold leading-5 tracking-[0.1px] ${account.role === "buyer" ? "text-[#1565c0]" : "text-[#1b5e20]"}`}>{roleLabel}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 py-2">
              <span className="text-[13px] leading-5 tracking-[0.1px] text-slate-600">Phone</span>
              <span className="text-[13px] leading-5 tracking-[0.1px] text-slate-900">{account.phone ?? "Not provided"}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 py-2">
              <span className="text-[13px] leading-5 tracking-[0.1px] text-slate-600">Location</span>
              <span className="text-right text-[13px] leading-5 tracking-[0.1px] text-slate-900">{account.location ?? "Not provided"}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-[16px] border border-[#e2e8f0] bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[24px] text-[#1b5e20]" aria-hidden="true">description</span>
              <div>
                <p className="text-[14px] font-semibold leading-5 tracking-[0.1px] text-slate-900">{account.documentLabel ?? "Submitted document"}</p>
                <p className="text-[13px] leading-5 tracking-[0.1px] text-slate-600">Submitted {formatDate(account.submittedAt)}</p>
              </div>
            </div>
            <button className="rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] font-semibold leading-5 tracking-[0.1px] text-slate-900" type="button">View file</button>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[16px] border border-[#e2e8f0] bg-white p-6 shadow-sm">
          <h2 className="text-[18px] font-semibold leading-6 tracking-[-0.1px] text-slate-900">Approval decision</h2>
          <label className="flex flex-col gap-2" htmlFor="review-note">
            <span className="text-[14px] font-semibold leading-5 tracking-[0.1px] text-slate-900">Review note (required for rejection)</span>
            <textarea
              id="review-note"
              rows="4"
              value={reviewNote}
              onChange={(event) => { setReviewNote(event.target.value); setError(""); }}
              placeholder="Add verification note or reason for rejection..."
              className="w-full rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-2 text-[14px] leading-5 tracking-[0.1px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20]"
            />
          </label>
          {error ? <p className="text-[13px] leading-5 tracking-[0.1px] text-red-700" role="alert">{error}</p> : null}
          <div className="flex items-center gap-2 pt-1 max-[500px]:flex-col max-[500px]:items-stretch">
            <button className="min-h-11 rounded-[12px] bg-[#1b5e20] px-6 py-2 text-[14px] font-semibold leading-5 tracking-[0.1px] !text-white disabled:cursor-not-allowed disabled:opacity-60" disabled={!isPending} onClick={() => saveDecision(ACCOUNT_STATUSES.APPROVED)} type="button">Approve account</button>
            <button className="min-h-11 rounded-[12px] bg-[#b91c1c] px-6 py-2 text-[14px] font-semibold leading-5 tracking-[0.1px] !text-white disabled:cursor-not-allowed disabled:opacity-60" disabled={!isPending} onClick={() => saveDecision(ACCOUNT_STATUSES.REJECTED)} type="button">Reject with note</button>
          </div>
        </section>
      </div>
    </main>
  );
}
