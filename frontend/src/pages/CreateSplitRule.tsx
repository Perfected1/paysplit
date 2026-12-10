import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getSplitRules, saveSplitRules, type SplitRule } from "./SplitRules";
import "./SplitRules.css";

type DestinationType = "wallet" | "beneficiary";
type AllocationType = "percentage" | "fixed";

export default function CreateSplitRule() {
  const navigate = useNavigate();
  const location = useLocation();
  const { ruleId } = useParams();

  const existingRule = ruleId
    ? getSplitRules().find((rule) => rule.id === ruleId)
    : undefined;

  const draft = location.state || {};

  const [name, setName] = useState(existingRule?.name || draft.name || "");
  const [destinationType, setDestinationType] = useState<DestinationType>(
    draft.destinationType || existingRule?.destinationType || "wallet",
  );
  const [destination, setDestination] = useState(
    draft.selectedDestination || existingRule?.destination || "",
  );

  const [allocationType, setAllocationType] = useState<AllocationType>(
    draft.allocationType || existingRule?.allocationType || "percentage",
  );
  const [allocationValue, setAllocationValue] = useState(
    draft.allocationValue ||
      (existingRule ? String(existingRule.allocationValue) : ""),
  );

  const [priority, setPriority] = useState(
    draft.priority || (existingRule ? String(existingRule.priority) : "1"),
  );

  const [error, setError] = useState("");

  const isEditing = Boolean(ruleId);

  const handleDestinationType = (type: DestinationType) => {
    setDestinationType(type);
    setDestination("");
  };

  const openDestinationPicker = () => {
    navigate(`/split-rules/choose-${destinationType}`, {
      state: {
        name,
        destinationType,
        allocationType,
        allocationValue,
        priority,
      },
    });
  };

  const handleSubmit = () => {
    setError("");

    const value = Number(allocationValue);
    const rulePriority = Number(priority);

    if (!name.trim() || !destination || !allocationValue.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a valid allocation amount.");
      return;
    }

    if (!Number.isInteger(rulePriority) || rulePriority < 1) {
      setError("Enter a valid priority.");
      return;
    }

    const currentRules = getSplitRules();

    const otherActiveRules = currentRules.filter(
      (rule) => rule.status === "active" && rule.id !== ruleId,
    );

    if (allocationType === "percentage") {
      if (!Number.isInteger(value) || value > 100) {
        setError("Percentage must be a whole number between 1 and 100.");
        return;
      }

      const existingPercentage = otherActiveRules
        .filter((rule) => rule.allocationType === "percentage")
        .reduce((sum, rule) => sum + rule.allocationValue, 0);

      if (existingPercentage + value > 100) {
        setError("Your percentage allocations cannot exceed 100%.");
        return;
      }
    } else if (!Number.isSafeInteger(value)) {
      setError("Enter a valid whole amount in naira.");
      return;
    }

    const updatedRule: SplitRule = {
      id: existingRule?.id || crypto.randomUUID(),
      name: name.trim(),
      destinationType,
      destination,
      allocationType,
      allocationValue: value,
      priority: rulePriority,
      status: existingRule?.status || "active",
    };

    const updatedRules = isEditing
      ? currentRules.map((rule) => (rule.id === ruleId ? updatedRule : rule))
      : [...currentRules, updatedRule];

    saveSplitRules(updatedRules);

    if (isEditing) {
      navigate(`/split-rules/${updatedRule.id}`);
    } else {
      navigate("/split-rules/success", {
        state: { ruleName: updatedRule.name },
      });
    }
  };

  if (isEditing && !existingRule) {
    return (
      <div className="dashboard-page split-form-page">
        <h2>Rule not found</h2>
        <button
          className="split-primary-button"
          onClick={() => navigate("/split-rules")}
        >
          Back to Split Rules
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-page split-form-page">
      <button
        className="split-back-button"
        onClick={() =>
          navigate(isEditing ? `/split-rules/${ruleId}` : "/split-rules")
        }
      >
        <i className="bi bi-arrow-left" /> Back
      </button>

      <div className="split-form-heading">
        <p className="split-eyebrow">AUTOMATE YOUR ALLOCATIONS</p>
        <h1>{isEditing ? "Edit Split Rule" : "Create Split Rule"}</h1>
        <p>
          {isEditing
            ? "Update how this destination receives your salary allocation."
            : "Choose where your salary should go and how much to allocate."}
        </p>
      </div>

      <form
        className="split-form-card"
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
        noValidate
      >
        <div className="split-form-group">
          <label htmlFor="rule-name">Rule name</label>
          <input
            id="rule-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Monthly savings"
            required
          />
        </div>

        <div className="split-form-group">
          <label>Destination type</label>
          <div className="split-choice-grid">
            <button
              type="button"
              className={destinationType === "wallet" ? "selected" : ""}
              onClick={() => handleDestinationType("wallet")}
            >
              <i className="bi bi-wallet2" />
              <span>Wallet</span>
            </button>

            <button
              type="button"
              className={destinationType === "beneficiary" ? "selected" : ""}
              onClick={() => handleDestinationType("beneficiary")}
            >
              <i className="bi bi-person" />
              <span>Beneficiary</span>
            </button>
          </div>
        </div>

        <div className="split-form-group">
          <label>Destination</label>
          <button
            type="button"
            className="split-destination-selector"
            onClick={openDestinationPicker}
          >
            <span>{destination || `Choose ${destinationType}`}</span>
            <i className="bi bi-chevron-right" />
          </button>
        </div>

        <div className="split-form-group">
          <label>Allocation method</label>
          <div className="split-choice-grid">
            <button
              type="button"
              className={allocationType === "percentage" ? "selected" : ""}
              onClick={() => {
                setAllocationType("percentage");
                setAllocationValue("");
              }}
            >
              <strong>%</strong>
              <span>Percentage</span>
            </button>

            <button
              type="button"
              className={allocationType === "fixed" ? "selected" : ""}
              onClick={() => {
                setAllocationType("fixed");
                setAllocationValue("");
              }}
            >
              <strong>₦</strong>
              <span>Fixed amount</span>
            </button>
          </div>
        </div>

        <div className="split-form-group">
          <label htmlFor="allocation-value">
            {allocationType === "percentage"
              ? "Percentage to allocate"
              : "Amount to allocate"}
          </label>

          <div className="split-input-with-suffix">
            <input
              id="allocation-value"
              type="number"
              min="1"
              max={allocationType === "percentage" ? 100 : undefined}
              step="1"
              value={allocationValue}
              onChange={(event) => setAllocationValue(event.target.value)}
              placeholder={
                allocationType === "percentage" ? "e.g. 20" : "e.g. 50000"
              }
              required
            />
            <span>{allocationType === "percentage" ? "%" : "NGN"}</span>
          </div>
        </div>

        <div className="split-form-group">
          <label htmlFor="priority">Rule priority</label>
          <input
            id="priority"
            type="number"
            min="1"
            step="1"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            required
          />
        </div>

        {error && <p className="split-form-error">{error}</p>}

        <button
          className="split-primary-button"
          type="button"
          onClick={handleSubmit}
        >
          {isEditing ? "Save Changes" : "Create Rule"}
        </button>
      </form>
    </div>
  );
}
