
import { useSearchParams } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

export default function Dashboard() {
  const [params] = useSearchParams();
  const onboarding = params.get('onboarding') === '1';

  return (
    <AuthLayout className="dashboard-screen">
      <div className="dashboard-scroll">
        <header className="dashboard-header">
          <div className="dashboard-greeting">
            <div className="dashboard-avatar">👨🏽</div>
            <div>
              <strong>Hello, Paul!</strong>
              <span>Saturday, Dec 25th, 2025</span>
            </div>
          </div>
          <button className="dashboard-bell" aria-label="Notifications">
            <i className="bi bi-bell-fill" />
          </button>

          <div className="dashboard-notice">
            <div className="dashboard-notice-top">
              <span><i className="bi bi-bell" /> Notification</span>
              <a href="/notifications">View <i className="bi bi-chevron-right" /></a>
            </div>
            <p>Split ₦4,750 to Emergency wallet account, Lorem Ipsum is simply dummy.</p>
            <span className="notice-indicator">—</span>
          </div>
        </header>

        <section className="dashboard-balance">
          <div className="dashboard-card-title">Salary Account Balance</div>
          <div className="dashboard-balance-amount">
            {onboarding ? '₦400' : '₦850,000'}
            <i className="bi bi-eye" />
          </div>
          <div className="dashboard-account">
            ••••2345 Paul Clarke
            <a href="/account">View Account Details</a>
          </div>
        </section>

        {onboarding && (
          <section className="onboarding-reminder">
            <span className="reminder-icon"><i className="bi bi-person-fill" /></span>
            <div>
              <strong>Complete Onboarding</strong>
              <p>Verify your account to unlock splitting and get a dedicated account number</p>
            </div>
            <i className="bi bi-chevron-right" />
          </section>
        )}

        <section className="dashboard-panel partition-panel">
          <div className="dashboard-panel-heading">
            <span>Salary Partition</span>
            <a href="/split-rules">See Rules <i className="bi bi-chevron-right" /></a>
          </div>

          <div className="partition-chart">
            <div className="partition-ring">
              <div className="partition-ring-inner">
                <span>Spend Account {onboarding ? 'Remainder' : 'Reminder'}</span>
                <strong>{onboarding ? '₦0' : '₦237,500'}</strong>
                {!onboarding && <small>28% Left for Living</small>}
              </div>
            </div>

            <div className="partition-stats">
              <div><strong>{onboarding ? '₦0' : '₦477,500'}</strong><span>Wallets</span></div>
              <div><strong>{onboarding ? '₦0' : '₦135,000'}</strong><span>Beneficiaries</span></div>
            </div>
          </div>
        </section>

        <section className="dashboard-panel cashflow-panel">
          <div className="dashboard-panel-heading">
            <span>Salary Allocation &amp; Split Cash Flow</span>
          </div>
          {!onboarding ? (
            <>
              <div className="cashflow-total">₦850,000 <span>↑18%</span> <small>from last month</small></div>
              <div className="cashflow-legend">
                <span>● Wallets</span><span>● Recipient/Beneficiaries</span>
              </div>
              <div className="cashflow-chart">
                {[
                  ['Jun 25', 54], ['Jul 25', 25], ['Aug 25', 70],
                  ['Sep 25', 43], ['Oct 25', 62], ['Feb 25', 42],
                ].map(([month, height]) => (
                  <div className="cashflow-column" key={month}>
                    <div className="cashflow-bar" style={{ height: `${height}%` }} />
                    <span>{month}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="cashflow-empty">
              <i className="bi bi-bar-chart-line" />
            </div>
          )}
        </section>
      </div>

      <nav className="dashboard-nav">
        <a className="active" href="/dashboard"><i className="bi bi-house-door-fill" />Home</a>
        <a href="/history"><i className="bi bi-clock-history" />History</a>
        <a href="/destinations"><i className="bi bi-credit-card-fill" />Destination</a>
        <a href="/split-rules"><i className="bi bi-wallet-fill" />Split Rules</a>
      </nav>
    </AuthLayout>
  );
}
