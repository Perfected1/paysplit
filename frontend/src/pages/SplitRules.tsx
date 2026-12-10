import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/common/BottomNav';
import './SplitRules.css';

export type SplitRule = {
  id: string;
  name: string;
  destinationType: 'wallet' | 'beneficiary';
  destination: string;
  allocationType: 'percentage' | 'fixed';
  allocationValue: number;
  priority: number;
  status: 'active' | 'paused';
};

const STORAGE_KEY = 'paysplit_split_rules';

export function getSplitRules(): SplitRule[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SplitRule[];
  } catch {
    return [];
  }
}

export function saveSplitRules(rules: SplitRule[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
}

export function formatAllocation(rule: SplitRule) {
  return rule.allocationType === 'percentage'
    ? `${rule.allocationValue}%`
    : `₦${rule.allocationValue.toLocaleString('en-NG')}`;
}

export default function SplitRules() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'active' | 'paused'>('all');
  const [rules, setRules] = useState<SplitRule[]>(getSplitRules);

  const filteredRules = useMemo(
    () => rules.filter((rule) => filter === 'all' || rule.status === filter),
    [rules, filter],
  );

  const activeRules = rules.filter((rule) => rule.status === 'active');

  const percentageTotal = activeRules
    .filter((rule) => rule.allocationType === 'percentage')
    .reduce((total, rule) => total + rule.allocationValue, 0);

  const fixedTotal = activeRules
    .filter((rule) => rule.allocationType === 'fixed')
    .reduce((total, rule) => total + rule.allocationValue, 0);

  const toggleStatus = (id: string) => {
    const updated = rules.map((rule) =>
      rule.id === id
        ? { ...rule, status: rule.status === 'active' ? 'paused' : 'active' } as SplitRule
        : rule,
    );

    saveSplitRules(updated);
    setRules(updated);
  };

  return (
    <div className="dashboard-page split-rules-page">
      <header className="split-page-header">
        <div>
          <p className="split-eyebrow">PAYMENT AUTOMATION</p>
          <h1>Split Rules</h1>
          <p>Manage how your incoming salary is allocated.</p>
        </div>

        <button
          className="split-add-button"
          onClick={() => navigate('/split-rules/create')}
        >
          <i className="bi bi-plus-lg" /> Create Rule
        </button>
      </header>

      <section className="allocation-summary">
        <div className="allocation-summary-heading">
          <div>
            <span>Allocation overview</span>
            <h2>Your salary distribution</h2>
          </div>
          <i className="bi bi-pie-chart" />
        </div>

        <div className="allocation-progress">
          <div className="allocation-progress-track">
            <div
              className="allocation-progress-fill"
              style={{ width: `${Math.min(percentageTotal, 100)}%` }}
            />
          </div>
          <div className="allocation-progress-labels">
            <span>{percentageTotal}% percentage-based allocation</span>
            <span>{activeRules.length} active rules</span>
          </div>
        </div>

        <div className="allocation-summary-grid">
          <div>
            <span>Fixed allocations</span>
            <strong>₦{fixedTotal.toLocaleString('en-NG')}</strong>
          </div>
          <div>
            <span>Percentage allocations</span>
            <strong>{percentageTotal}%</strong>
          </div>
          <div>
            <span>Paused rules</span>
            <strong>{rules.filter((rule) => rule.status === 'paused').length}</strong>
          </div>
        </div>

        <p className="allocation-summary-note">
          Fixed amounts and percentage allocations are shown separately.
          The final available balance depends on the salary received.
        </p>
      </section>

      <div className="split-list-heading">
        <div>
          <h2>Your rules</h2>
          <p>{rules.length} saved {rules.length === 1 ? 'rule' : 'rules'}</p>
        </div>

        <div className="split-filter-tabs">
          {(['all', 'active', 'paused'] as const).map((item) => (
            <button
              key={item}
              className={filter === item ? 'selected' : ''}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filteredRules.length > 0 ? (
        <div className="split-rule-list">
          {filteredRules.map((rule) => (
            <article
              className="split-rule-card"
              key={rule.id}
              onClick={() => navigate(`/split-rules/${rule.id}`)}
            >
              <div className="split-rule-icon">
                <i className={`bi ${rule.destinationType === 'wallet' ? 'bi-wallet2' : 'bi-person'}`} />
              </div>

              <div className="split-rule-information">
                <div className="split-rule-title-row">
                  <h3>{rule.name}</h3>
                  <span className={`rule-status ${rule.status}`}>
                    {rule.status}
                  </span>
                </div>
                <p>{rule.destination}</p>
                <span className="split-rule-destination-type">
                  {rule.destinationType === 'wallet' ? 'Wallet' : 'Beneficiary'}
                  {' · '}Priority {rule.priority}
                </span>
              </div>

              <div className="split-rule-amount">
                <strong>{formatAllocation(rule)}</strong>
                <i className="bi bi-chevron-right" />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="split-empty-state">
          <div className="split-empty-icon">
            <i className="bi bi-sliders" />
          </div>
          <h3>{filter === 'all' ? 'No Split Rules Yet' : `No ${filter} rules`}</h3>
          <p>
            {filter === 'all'
              ? 'Create a rule to decide how your incoming salary should be distributed.'
              : `You don't have any ${filter} rules at the moment.`}
          </p>
          {filter === 'all' && (
            <button
              className="split-primary-button"
              onClick={() => navigate('/split-rules/create')}
            >
              Create your first rule
            </button>
          )}
        </div>
      )}

      <BottomNav />
    </div>
  );
}