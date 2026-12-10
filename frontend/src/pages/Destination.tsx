import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/common/BottomNav';
import './Destination.css';

type DestinationTab = 'wallet' | 'beneficiary';

type Activity = {
  name: string;
  amount: string;
  status: string;
  type: 'green' | 'red';
};

type Beneficiary = {
  name: string;
  bank: string;
  date: string;
};

const activities: Activity[] = [
  {
    name: 'Dec Trip Fund Wallet',
    amount: '-₦850,000',
    status: 'Success',
    type: 'green',
  },
  {
    name: 'Emergency Buffer',
    amount: '-₦850,000',
    status: 'Success',
    type: 'green',
  },
  {
    name: 'Split from Salary',
    amount: '-₦850,000',
    status: 'Success',
    type: 'red',
  },
  {
    name: 'Primary Spend Account',
    amount: '-₦850,000',
    status: 'Success',
    type: 'red',
  },
];

const beneficiaries: Beneficiary[] = [
  {
    name: 'Funke Adebayo',
    bank: 'Zenith Bank PLC',
    date: 'Nov 25',
  },
  {
    name: 'Yinka Jinadu',
    bank: 'Eco Bank',
    date: 'Nov 25',
  },
  {
    name: 'Ebuka Idris',
    bank: 'Sterling Bank',
    date: 'Nov 25',
  },
  {
    name: 'James Andrew',
    bank: 'Jaiz Bank',
    date: 'Nov 25',
  },
];

export default function Destination() {
  const [activeTab, setActiveTab] = useState<DestinationTab>('wallet');
  const navigate = useNavigate();

  const handleViewWallet = () => {
    navigate('/wallet/dec-trip-fund');
  };

  const handleCreateWallet = () => {
    navigate('/wallet/create');
  };

  const handleViewActivity = () => {
    navigate('/wallet/dec-trip-fund/activity');
  };

  const handleAddBeneficiary = () => {
    navigate('/beneficiary/create');
  };

  const handleViewBeneficiary = (beneficiary: Beneficiary) => {
    navigate('/beneficiary/details', {
      state: {
        beneficiary: {
          name: beneficiary.name,
          bank: beneficiary.bank,
          accountNumber: '',
          category: 'Other',
        },
      },
    });
  };

  return (
    <div className="destination-page">
      <header className="destination-header">
        <h1>Destination</h1>
      </header>

      <main className="destination-content">
        <div className="destination-tabs">
          <button
            type="button"
            className={activeTab === 'wallet' ? 'selected' : ''}
            onClick={() => setActiveTab('wallet')}
          >
            Wallet
          </button>

          <button
            type="button"
            className={activeTab === 'beneficiary' ? 'selected' : ''}
            onClick={() => setActiveTab('beneficiary')}
          >
            Beneficiary
          </button>
        </div>

        {activeTab === 'wallet' && (
          <section className="wallet-section">
            <article className="wallet-card">
              <div className="wallet-card-heading">
                <div className="wallet-icon">
                  <i className="bi bi-wallet2" />
                </div>

                <div className="wallet-title">
                  <h2>Dec Trip Fund</h2>
                  <span>Vacation</span>
                </div>

                <strong>₦220,000</strong>
              </div>

              <div className="wallet-target">
                <span>Target: ₦1,500,000</span>
                <strong>30%</strong>
              </div>

              <div className="wallet-progress">
                <div style={{ width: '30%' }} />
              </div>

              <div className="wallet-card-footer">
                <span>Created: Dec 23 2026</span>

                <button type="button" onClick={handleViewWallet}>
                  View wallet <i className="bi bi-arrow-right" />
                </button>
              </div>
            </article>

            <button
              className="create-destination-button"
              type="button"
              onClick={handleCreateWallet}
            >
              <i className="bi bi-plus-lg" />
              Create Wallet
            </button>

            <div className="destination-section-heading">
              <h2>Recent Activity</h2>

              <button type="button" onClick={handleViewActivity}>
                See all
              </button>
            </div>

            <ActivityList />
          </section>
        )}

        {activeTab === 'beneficiary' && (
          <section className="beneficiary-section">
            {beneficiaries.map((beneficiary) => (
              <article
                className="beneficiary-card"
                key={beneficiary.name}
                onClick={() => handleViewBeneficiary(beneficiary)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleViewBeneficiary(beneficiary);
                  }
                }}
              >
                <div>
                  <h2>{beneficiary.name}</h2>
                  <span>{beneficiary.bank}</span>
                </div>

                <div className="beneficiary-next-split">
                  <span>Next Split</span>
                  <small>{beneficiary.date}</small>
                </div>
              </article>
            ))}

            <button
              className="create-destination-button add-beneficiary-button"
              type="button"
              onClick={handleAddBeneficiary}
            >
              <i className="bi bi-plus-lg" />
              Add Beneficiary
            </button>
          </section>
        )}
      </main>

      <BottomNav />
    </div>
  );
}

function ActivityList() {
  return (
    <div className="activity-list">
      <h3>January</h3>

      {activities.map((activity, index) => (
        <article
          className="activity-row"
          key={`${activity.name}-${index}`}
        >
          <div className={`activity-icon ${activity.type}`}>
            <i
              className={`bi ${
                activity.type === 'green'
                  ? 'bi-arrow-down-left'
                  : 'bi-arrow-up-right'
              }`}
            />
          </div>

          <div className="activity-description">
            <strong>{activity.name}</strong>
            <span>Jan 21, 2025</span>
          </div>

          <div className="activity-amount">
            <strong>{activity.amount}</strong>
            <span>{activity.status}</span>
          </div>
        </article>
      ))}
    </div>
  );
}