import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

export default function AuthTopBar({ backTo = null, backLabel = "Go back" }) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center gap-2.5">
      {backTo ? (
        <button
          type="button"
          aria-label={backLabel}
          onClick={() => navigate(backTo)}
          className="min-h-[44px] min-w-[44px] rounded-full bg-surface-container hover:bg-surface-dim text-on-surface-variant border border-border flex items-center justify-center flex-shrink-0 cursor-pointer"
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
      ) : null}
      <div className="flex items-center gap-2.5">
        <img
          src="/icons/omishgo.svg"
          alt=""
          className="w-9 h-9 object-contain rounded-lg bg-surface p-1 border border-border"
        />
        <span className="text-[18px] font-semibold text-farmer-text-deep">OmishGo</span>
      </div>
    </header>
  );
}
