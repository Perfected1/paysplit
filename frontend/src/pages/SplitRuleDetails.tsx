import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  formatAllocation,
  getSplitRules,
  saveSplitRules,
} from './SplitRules';
import './SplitRules.css';

export default function SplitRuleDetails() {
  const navigate = useNavigate();
  const { ruleId } = useParams();
  const [rules, setRules] = useState(getSplitRules);
  const [showActions, setShowActions] = useState(false);

  const rule = rules.find((item) => item.id === ruleId);

  if (!rule) {
    return (
      <div className="dashboard-page split-form-page">
        <button className="split-back-button" onClick={() => navigate('/split-rules')}>
          <i className="bi bi-arrow-left" /> Back to rules
        </button>
        <div className="split-empty-state">
          <h3>Rule not found</h3>
          <p>This rule may have been deleted or is no longer available.</p>
        </div>
      </div>
    );
  }

  const updateRuleStatus = () => {
    const updated = rules.map((item) =>
      item.id === rule.id
        ? { ...item, status: item.status === 'active' ? 'paused' : 'active' } as typeof item
        : item,
    );

    saveSplitRules(updated);
    setRules(updated);
    setShowActions(false);
  };

  const deleteRule = () => {
    if (!window.confirm('Are you sure you want to delete this split rule?')) return;

    const updated = rules.filter((item) => item.id !== rule.id);
    saveSplitRules(updated);
    navigate('/split-rules');
  };

  return (
    <div className="dashboard-page split-form-page">
      <div className="split-details-topbar">
        <button className="split-back-button" onClick={() => navigate('/split-rules')}>
          <i className="bi bi-arrow-left" /> Back
        </button>

        <button
          className="split-more-button"
          onClick={() => setShowActions(!showActions)}
          aria-label="Rule actions"
        >
          <i className="bi bi-three-dots" />
        </button>

        {showActions && (
          <div className="split-actions-menu">
            <button onClick={() => navigate(`/split-rules/${rule.id}/edit`)}>
              <i className="bi bi-pencil" /> Edit rule
            </button>
            <button onClick={updateRuleStatus}>
              <i className="bi bi-pause-circle" />
              {rule.status === 'active' ? 'Pause rule' : 'Resume rule'}
            </button>
            <button className="delete-action" onClick={deleteRule}>
              <i className="bi bi-trash" /> Delete rule
            </button>
          </div>
        )}
      </div>

      <div className="split-form-heading">
        <p className="split-eyebrow">RULE DETAILS</p>
        <h1>{rule.name}</h1>
        <span className={`rule-status ${rule.status}`}>{rule.status}</span>
      </div>

      <section className="split-detail-amount-card">
        <span>Allocation amount</span>
        <strong>{formatAllocation(rule)}</strong>
        <p>Per eligible salary allocation</p>
      </section>

      <section className="split-detail-card">
        <h2>Rule information</h2>

        <div className="split-detail-row">
          <span>Rule name</span>
          <strong>{rule.name}</strong>
        </div>

        <div className="split-detail-row">
          <span>Destination type</span>
          <strong>
            {rule.destinationType === 'wallet' ? 'Wallet' : 'Beneficiary'}
          </strong>
        </div>

        <div className="split-detail-row">
          <span>Destination</span>
          <strong>{rule.destination}</strong>
        </div>

        <div className="split-detail-row">
          <span>Allocation method</span>
          <strong>
            {rule.allocationType === 'percentage' ? 'Percentage' : 'Fixed amount'}
          </strong>
        </div>

        <div className="split-detail-row">
          <span>Priority</span>
          <strong>{rule.priority}</strong>
        </div>

        <div className="split-detail-row">
          <span>Status</span>
          <strong className={rule.status === 'active' ? 'text-success' : 'text-muted'}>
            {rule.status === 'active' ? 'Active' : 'Paused'}
          </strong>
        </div>
      </section>

      <button
        className="split-primary-button"
        onClick={() => navigate(`/split-rules/${rule.id}/edit`)}
      >
        Edit Rule
      </button>
    </div>
  );
}