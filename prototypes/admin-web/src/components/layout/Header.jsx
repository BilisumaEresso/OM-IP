import { Menu, RotateCcw } from "lucide-react";
import Badge from "../ui/Badge.jsx";
import Button from "../ui/Button.jsx";
import { resetDemoData } from "../../lib/resetDemoData.js";

export default function Header({ onMenuClick, onReset }) {
  const handleReset = () => {
    resetDemoData();
    onReset?.();
  };

  return (
    <header className="admin-header">
      <div className="admin-header__meta">
        <button
          type="button"
          className="ui-button ui-button--outline admin-mobile-toggle"
          aria-label="Open navigation menu"
          onClick={onMenuClick}
          style={{ minWidth: "44px", padding: "8px" }}
        >
          <Menu size={18} aria-hidden="true" />
        </button>
        <Badge variant="warning">DEMO MODE</Badge>
        <span className="admin-header__message">
          Synthetic local admin data (English-only prototype)
        </span>
      </div>

      <Button className="admin-header__reset" variant="secondary" onClick={handleReset}>
        <RotateCcw size={15} aria-hidden="true" />
        <span>Reset demo data</span>
      </Button>
    </header>
  );
}
