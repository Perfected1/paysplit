
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BottomNav from '../components/common/BottomNav';
import './WalletDetails.css';

type Transaction = {
  name: string;
  date: string;
  amount: string;
  direction: 'in' | 'out';
};

const transactions: Transaction[] = [
  { name: 'Dec Trip Fund Wallet', date: 'Jan 21, 2025', amount: '₦850,000', direction: 'in' },
  { name: 'Emergency Buffer', date: 'Jan 21, 2025', amount: '₦850,000', direction: 'out' },
  { name: 'Split from Salary', date: 'Jan 21, 2025', amount: '₦850,000', direction: 'in' },
  { name: 'Primary Spend Account', date: 'Jan 21, 2025', amount: '₦850,000', direction: 'out' },
  { name: 'Emergency Buffer', date: 'Dec 21, 2024', amount: '₦850,000', direction: 'out' },
  { name: 'Primary Spend Account', date: 'Dec 21, 2024', amount: '₦850,000', direction: 'in' },
];

function TransactionRows({ items }: { items: Transaction[] }) {
  return (
    <div className="wallet-transactions">
      {items.map((item, index) => (
        <div className="wallet-transaction" key={`${item.name}-${index}`}>
          <div className={`transaction-symbol ${item.direction}`}>
            <i className={`bi ${item.direction === 'in' ? 'bi-arrow-down-left' : 'bi-arrow-up-right'}`} />
          </div>
          <div className="transaction-info">
            <strong>{item.name}</strong>
            <span>{item.date}</span>
          </div>
          <div className="transaction-value">
            <strong className={item.direction === 'in' ? 'money-in' : ''}>
              {item.direction === 'in' ? '+' : '-'}{item.amount}
            </strong>
            <span>Success</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function WalletDetails() {
  const navigate = useNavigate();
  const { walletId } = useParams();

  return (
    <div className="wallet-page">
      <header className="wallet-page-header">
        <button onClick={() => navigate('/destination')} aria-label="Go back">
          <i className="bi bi-arrow-left" />
        </button>
        <h1>Dec Trip Fund</h1>
        <button aria-label="More options">
          <i className="bi bi-three-dots-vertical" />
        </button>
      </header>

      <main className="wallet-page-content">
        <section className="wallet-balance-card">
          <span>Available Balance</span>
          <h2>₦1,610,000</h2>
          <small>Available in Wallet</small>
        </section>

        <section className="linked-rule-section">
          <h3>Linked Rule</h3>
          <div className="linked-rule-card">
            <div className="rule-meta">
              <span>Allocation Method/Value</span>
              <span>Last Modified: Nov 27, 2025</span>
            </div>
            <strong>20%</strong>
            <button onClick={() => navigate('/split-rules')}>
              <i className="bi bi-arrow-repeat" /> Reconfigure Rule
            </button>
          </div>
        </section>

        <section className="wallet-recent-section">
          <div className="wallet-section-heading">
            <h3>Recent Activity</h3>
            <button onClick={() => navigate(`/wallet/${walletId || 'dec-trip-fund'}/activity`)}>
              See all
            </button>
          </div>

          <h4>January</h4>
          <TransactionRows items={transactions.slice(0, 4)} />
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

export function WalletActivity() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = transactions.filter((item) => {
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Money In' && item.direction === 'in') ||
      (filter === 'Money Out' && item.direction === 'out');

    return matchesFilter && item.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="wallet-page">
      <header className="wallet-page-header">
        <button onClick={() => navigate(-1)} aria-label="Go back">
          <i className="bi bi-arrow-left" />
        </button>
        <h1>Details</h1>
      </header>

      <main className="wallet-page-content">
        <div className="wallet-search">
          <i className="bi bi-search" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
          />
        </div>

        <div className="wallet-filters">
          {['All', 'Money In', 'Money Out'].map((item) => (
            <button
              key={item}
              className={filter === item ? 'active' : ''}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <h4>January</h4>
        <TransactionRows items={filtered.filter((item) => item.date.startsWith('Jan'))} />

        <h4 className="wallet-month-heading">December</h4>
        <TransactionRows items={filtered.filter((item) => item.date.startsWith('Dec'))} />

        {filtered.length === 0 && (
          <p className="wallet-empty-result">No transactions found.</p>
        )}
      </main>

      <BottomNav />
    </div>
  );
}

export function CreateWallet() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Emergency');
  const [target, setTarget] = useState('');
  const [noTarget, setNoTarget] = useState(false);
  const [accent, setAccent] = useState('Green');

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;

    navigate('/wallet/created', {
      state: { name, category, target, noTarget, accent },
    });
  }

  return (
    <div className="wallet-modal-page">
      <div className="wallet-modal">
        <button className="wallet-modal-close" onClick={() => navigate('/destination')} aria-label="Close">
          <i className="bi bi-x-lg" />
        </button>

        <h2>Create New Wallet</h2>

        <form onSubmit={handleSave}>
          <label>Wallet Name *</label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g Children school fees"
            required
          />

          <label>Select Category</label>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>Emergency</option>
            <option>Savings</option>
            <option>Food & Drinks</option>
            <option>Education</option>
            <option>Travel</option>
            <option>Others</option>
          </select>

          <label>Budget Target Amount (₦)</label>
          <input
            type="number"
            min="0"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            placeholder="e.g ₦1,500,000"
            disabled={noTarget}
          />

          <label className="wallet-checkbox">
            <input
              type="checkbox"
              checked={noTarget}
              onChange={(event) => setNoTarget(event.target.checked)}
            />
            No Target Amount
          </label>

          <label>Accent Color</label>
          <select value={accent} onChange={(event) => setAccent(event.target.value)}>
            <option>Green</option>
            <option>Blue</option>
            <option>Orange</option>
            <option>Purple</option>
            <option>Red</option>
          </select>

          <div className="wallet-modal-actions">
            <button type="button" className="wallet-secondary" onClick={() => navigate('/destination')}>
              Save
            </button>
            <button type="submit" className="wallet-primary">
              Create Rule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function WalletCreated() {
  const navigate = useNavigate();

  return (
    <div className="wallet-modal-page">
      <div className="wallet-success-modal">
        <div className="wallet-success-icon">
          <i className="bi bi-check-lg" />
        </div>
        <h2>Wallet Created Successfully</h2>
        <p>Your wallet has been created successfully!</p>
        <div className="wallet-modal-actions">
          <button className="wallet-secondary" onClick={() => navigate('/destination')}>
            Close
          </button>
          <button className="wallet-primary" onClick={() => navigate('/dashboard')}>
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
