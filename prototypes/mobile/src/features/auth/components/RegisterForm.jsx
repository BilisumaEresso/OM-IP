import { useState } from "react";
import { AlertCircle, IdCard, Paperclip } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";
import { LOCATIONS, ROLES } from "../../../lib/constants.js";
import { validateRegistrationInput } from "../../../lib/validators.js";

const SAMPLE_DOCUMENTS = {
  [ROLES.FARMER]: "Cooperative Member Card (Simulated Attachment)",
  [ROLES.BUYER]: "Wholesale Trade License (Simulated Attachment)"
};

export default function RegisterForm({ role, onSubmit, errorMessage = "" }) {
  const [fullName, setFullName] = useState("");
  const [demoHandle, setDemoHandle] = useState("");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [organizationName, setOrganizationName] = useState("");
  const [password, setPassword] = useState("");
  const [documentLabel, setDocumentLabel] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const isBuyer = role === ROLES.BUYER;

  const handleSimulateAttach = () => {
    setDocumentLabel(SAMPLE_DOCUMENTS[role] ?? "Sample Eligibility Document (Simulated)");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const check = validateRegistrationInput({
      fullName,
      demoHandle,
      location,
      role,
      organizationName,
      password
    });
    setFieldErrors(check.fieldErrors);
    if (!check.valid) return;

    onSubmit({
      fullName,
      demoHandle,
      location,
      role,
      organizationName,
      documentLabel: documentLabel || "No document attached (Optional)"
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }} noValidate>
      {errorMessage ? (
        <div className="alert-banner alert-banner--error" role="alert">
          <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <Input
        label="Full name"
        placeholder="e.g. Lemma Bekele"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={fieldErrors.fullName}
      />

      <Input
        label="Synthetic demo handle"
        placeholder="e.g. DEMO-FRM-09"
        hint="Use a fictional demo ID only — never enter real personal phone numbers."
        value={demoHandle}
        onChange={(e) => setDemoHandle(e.target.value)}
        error={fieldErrors.demoHandle}
      />

      <Select
        label="Region & Woreda"
        options={LOCATIONS}
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        error={fieldErrors.location}
      />

      {isBuyer ? (
        <Input
          label="Business / Organization name"
          placeholder="e.g. Adama Bulk Produce Traders"
          hint="Required for Eligible Buyer bulk-purchasing verification."
          value={organizationName}
          onChange={(e) => setOrganizationName(e.target.value)}
          error={fieldErrors.organizationName}
        />
      ) : null}

      <Input
        type="password"
        label="Demo password"
        placeholder="Minimum 8 characters"
        hint="Validated locally; not stored in plaintext."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErrors.password}
        autoComplete="new-password"
      />

      <div className="rounded-xl bg-surface border border-border p-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <IdCard
            size={22}
            aria-hidden="true"
            className={`flex-shrink-0 ${isBuyer ? "text-buyer-primary" : "text-primary"}`}
          />
          <div className="min-w-0">
            <strong className="block text-[14px] font-semibold text-on-surface truncate">
              {isBuyer ? "Trade License / Cooperative ID" : "ID or Cooperative Document"}
            </strong>
            <span className="block text-[12px] text-on-surface-variant truncate">
              {documentLabel || "Optional for demo review (simulated only)"}
            </span>
          </div>
        </div>
        <Button type="button" variant="outline" onClick={handleSimulateAttach}>
          <Paperclip size={15} aria-hidden="true" />
          <span>{documentLabel ? "Attached" : "Attach"}</span>
        </Button>
      </div>

      <Button type="submit" variant={isBuyer ? "buyer" : "primary"} fullWidth>
        Submit registration
      </Button>
    </form>
  );
}
