
import { useLocation, useNavigate } from 'react-router-dom';
import './AccountDetails.css';

type Transaction = {
  type: string;
  amount: string;
  status: string;
  reference: string;
  date: string;
  destination: string;
};

const defaultTransaction: Transaction = {
  type: 'Salary',
  amount: '₦850,000',
  status: 'Success',
  reference: 'PAY-20261025-9901',
  date: '24 Dec, 2025',
  destination: 'Transfer from TN',
};

export default function TransactionDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const transaction: Transaction =
    location.state?.transaction ?? defaultTransaction;

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(transaction.reference);
    } catch {
      // Clipboard access may be unavailable in some browser contexts.
    }
  }

  return (
    <div className="transaction-details-page">
      <header className="account-details-header">
        <button
          type="button"
          className="account-back-button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <i className="bi bi-arrow-left" />
        </button>

        <h1>Details</h1>
      </header>

      <main className="transaction-details-content">
        <section className="transaction-summary-card">
          <div className="transaction-type-row">
            <span>{transaction.type}</span>
          </div>

          <div className="transaction-amount-row">
            <h2>{transaction.amount}</h2>
            <span className="transaction-success">{transaction.status}</span>
          </div>

          <div className="transaction-detail-field">
            <span>Reference No</span>
            <div>
              <strong>{transaction.reference}</strong>
              <button
                type="button"
                onClick={copyReference}
                aria-label="Copy reference number"
              >
                <i className="bi bi-copy" />
              </button>
            </div>
          </div>

          <div className="transaction-detail-field">
            <span>Date</span>
            <strong>{transaction.date}</strong>
          </div>

          <div className="transaction-detail-field">
            <span>Destination</span>
            <strong>{transaction.destination}</strong>
          </div>
        </section>
      </main>
    </div>
  );
}
