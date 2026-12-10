
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { SavedBeneficiary } from './Beneficiaries';
import BottomNav from '../components/common/BottomNav';
import './AccountDetails.css';

const defaultBeneficiary: SavedBeneficiary = {
  name: 'Funke Adebayo',
  bank: 'Zenith Bank PLC',
  accountNumber: '1029284756',
  category: 'Food & Drinks',
};

const transfers = [
  { amount: '₦850,000', direction: 'in' as const },
  { amount: '₦850,000', direction: 'out' as const },
  { amount: '₦850,000', direction: 'in' as const },
  { amount: '₦850,000', direction: 'out' as const },
  { amount: '₦850,000', direction: 'in' as const },
];

export default function BeneficiaryDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const [beneficiary, setBeneficiary] = useState<SavedBeneficiary>(
    location.state?.beneficiary ?? defaultBeneficiary,
  );
  const [showMenu, setShowMenu] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editName, setEditName] = useState(beneficiary.name);
  const [editCategory, setEditCategory] = useState(beneficiary.category);

  function saveChanges(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setBeneficiary({
      ...beneficiary,
      name: editName.trim(),
      category: editCategory,
    });

    setShowEdit(false);
  }

  function deleteBeneficiary() {
    const confirmed = window.confirm(
      `Delete ${beneficiary.name} from your beneficiaries?`,
    );

    if (confirmed) {
      navigate('/beneficiaries', { replace: true });
    }
  }

  return (
    <div className="account-details-page">
      <header className="account-details-header">
        <button
          type="button"
          className="account-back-button"
          onClick={() => navigate('/beneficiaries')}
          aria-label="Go back"
        >
          <i className="bi bi-arrow-left" />
        </button>

        <h1>{beneficiary.name}</h1>

        <div className="account-menu-wrapper">
          <button
            type="button"
            className="account-menu-button"
            onClick={() => setShowMenu(!showMenu)}
            aria-label="More options"
          >
            <i className="bi bi-three-dots-vertical" />
          </button>

          {showMenu && (
            <div className="account-action-menu">
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false);
                  setShowEdit(true);
                }}
              >
                Edit
              </button>

              <button
                type="button"
                className="delete-action"
                onClick={() => {
                  setShowMenu(false);
                  deleteBeneficiary();
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="account-details-content">
        <section className="beneficiary-summary-card">
          <span>Total Allocated</span>
          <h2>₦1,610,000</h2>
          <small>Cumulative Salary Split</small>

          <div className="beneficiary-account-meta">
            <div>
              <span>Account No</span>
              <strong>{beneficiary.accountNumber}</strong>
            </div>

            <span className="beneficiary-category">
              {beneficiary.category}
            </span>
          </div>

          <div className="beneficiary-bank-meta">
            <span>Bank Name</span>
            <strong>{beneficiary.bank}</strong>
          </div>
        </section>

        <section className="beneficiary-linked-rule">
          <h3>Linked Rule</h3>

          <div className="beneficiary-rule-card">
            <div className="beneficiary-rule-meta">
              <span>Allocation Method/Value</span>
              <span>Last Modified: Nov 27, 2025</span>
            </div>

            <strong>20%</strong>

            <button
              type="button"
              onClick={() => navigate('/split-rules')}
            >
              <i className="bi bi-arrow-repeat" />
              Reconfigure Rule
            </button>
          </div>
        </section>

        <section className="beneficiary-transfer-history">
          <h3>Transfer History</h3>
          <h4>January</h4>

          {transfers.map((transfer, index) => (
            <button
              type="button"
              className="beneficiary-transfer-row"
              key={index}
              onClick={() =>
                navigate('/transaction/details', {
                  state: {
                    transaction: {
                      type: 'Transfer from TN',
                      amount: transfer.amount,
                      status: 'Success',
                      reference: `PAY-20261025-990${index + 1}`,
                      date: '24 Dec, 2025',
                      destination: beneficiary.name,
                    },
                  },
                })
              }
            >
              <span className={`transfer-direction-icon ${transfer.direction}`}>
                <i
                  className={`bi ${
                    transfer.direction === 'in'
                      ? 'bi-arrow-down-left'
                      : 'bi-arrow-up-right'
                  }`}
                />
              </span>

              <span className="transfer-description">
                <strong>Transfer from TN</strong>
                <small>Jan 21, 2025</small>
              </span>

              <span className="transfer-amount">
                <strong>{transfer.amount}</strong>
                <small>Success</small>
              </span>
            </button>
          ))}
        </section>
      </main>

      <BottomNav />

      {showEdit && (
        <div className="account-edit-overlay">
          <form className="account-edit-modal" onSubmit={saveChanges}>
            <button
              type="button"
              className="account-edit-close"
              onClick={() => setShowEdit(false)}
              aria-label="Close"
            >
              <i className="bi bi-x-lg" />
            </button>

            <h2>Edit Beneficiary</h2>

            <label htmlFor="edit-beneficiary-name">Beneficiary Name</label>
            <input
              id="edit-beneficiary-name"
              value={editName}
              onChange={(event) => setEditName(event.target.value)}
              required
            />

            <label htmlFor="edit-beneficiary-category">Select Category</label>
            <select
              id="edit-beneficiary-category"
              value={editCategory}
              onChange={(event) => setEditCategory(event.target.value)}
            >
              <option>Emergency</option>
              <option>Food & Drinks</option>
              <option>Education</option>
              <option>Family</option>
              <option>Rent</option>
              <option>Others</option>
            </select>

            <button type="submit" className="account-edit-save">
              Save Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
