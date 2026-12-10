import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './SplitRules.css';

const destinations = {
  wallet: [
    { name: 'Dec Trip Fund', description: 'Travel savings wallet', icon: 'bi-airplane' },
    { name: 'Emergency Savings', description: 'Emergency fund', icon: 'bi-shield-check' },
    { name: 'General Savings', description: 'General savings wallet', icon: 'bi-wallet2' },
  ],
  beneficiary: [
    { name: 'Funke Adebayo', description: 'Zenith Bank', icon: 'bi-person' },
    { name: 'Mother', description: 'Saved beneficiary', icon: 'bi-person' },
    { name: 'Brother', description: 'Saved beneficiary', icon: 'bi-person' },
  ],
};

export default function ChooseSplitDestination() {
  const navigate = useNavigate();
  const location = useLocation();
  const { type } = useParams();

  const destinationType = type === 'beneficiary' ? 'beneficiary' : 'wallet';
  const options = destinations[destinationType];

  const handleSelect = (destination: string) => {
    navigate('/split-rules/create', {
      state: {
        ...location.state,
        destinationType,
        selectedDestination: destination,
      },
    });
  };

  return (
    <div className="dashboard-page split-form-page">
      <button
        className="split-back-button"
        onClick={() => navigate('/split-rules/create', { state: location.state })}
      >
        <i className="bi bi-arrow-left" /> Back
      </button>

      <div className="split-form-heading">
        <p className="split-eyebrow">CHOOSE DESTINATION</p>
        <h1>Select {destinationType === 'wallet' ? 'Wallet' : 'Beneficiary'}</h1>
        <p>
          Choose where this split rule should send its allocation.
        </p>
      </div>

      <div className="split-destination-list">
        {options.map((item) => (
          <button
            type="button"
            className="split-destination-option"
            key={item.name}
            onClick={() => handleSelect(item.name)}
          >
            <span className="split-destination-icon">
              <i className={`bi ${item.icon}`} />
            </span>

            <span className="split-destination-copy">
              <strong>{item.name}</strong>
              <small>{item.description}</small>
            </span>

            <i className="bi bi-chevron-right split-destination-arrow" />
          </button>
        ))}
      </div>

      <button
        type="button"
        className="split-secondary-button"
        onClick={() => navigate(
          destinationType === 'wallet' ? '/wallet/create' : '/beneficiary/create',
        )}
      >
        <i className="bi bi-plus-lg" /> Add New {destinationType === 'wallet' ? 'Wallet' : 'Beneficiary'}
      </button>
    </div>
  );
}