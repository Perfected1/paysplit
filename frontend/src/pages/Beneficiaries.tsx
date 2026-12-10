
import { useLocation, useNavigate } from 'react-router-dom';
import BottomNav from '../components/common/BottomNav';
import './Beneficiaries.css';

export type SavedBeneficiary = {
  name: string;
  bank: string;
  accountNumber: string;
  category: string;
};

export default function Beneficiaries() {
  const navigate = useNavigate();
  const location = useLocation();

  const savedBeneficiary = location.state?.savedBeneficiary as
    | SavedBeneficiary
    | undefined;

  const beneficiaries: SavedBeneficiary[] = savedBeneficiary
    ? [savedBeneficiary]
    : [];

  return (
    <div className="beneficiaries-page">
      <header className="beneficiaries-header">
        <button
          type="button"
          className="beneficiaries-back"
          onClick={() => navigate('/destination')}
          aria-label="Go back"
        >
          <i className="bi bi-arrow-left" />
        </button>

        <h1>Beneficiaries</h1>

        <button
          type="button"
          className="beneficiaries-add-link"
          onClick={() => navigate('/beneficiary/create')}
        >
          Add
        </button>
      </header>

      <main className="beneficiaries-content">
        {beneficiaries.length > 0 ? (
          <div className="saved-beneficiaries-list">
            {beneficiaries.map((beneficiary) => (
              <button
                type="button"
                className="saved-beneficiary-item"
                key={`${beneficiary.accountNumber}-${beneficiary.bank}`}
                onClick={() =>
                  navigate('/beneficiary/details', {
                    state: { beneficiary },
                  })
                }
              >
                <div className="saved-beneficiary-avatar">
                  <i className="bi bi-person" />
                </div>

                <div className="saved-beneficiary-info">
                  <strong>{beneficiary.name}</strong>
                  <span>{beneficiary.bank}</span>
                  <small>{beneficiary.accountNumber}</small>
                </div>

                <i className="bi bi-chevron-right" />
              </button>
            ))}
          </div>
        ) : (
          <div className="beneficiaries-empty-state">
            <div className="beneficiaries-empty-illustration">
              <div className="empty-illustration-dot" />
              <div className="empty-illustration-card">
                <span />
                <span />
                <span />
              </div>
            </div>

            <h2>No Saved Beneficiary Yet</h2>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
