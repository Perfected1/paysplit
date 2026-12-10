
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <AuthLayout className="welcome-screen">
      <section className="welcome-content">
        <div className="welcome-success">
          <div className="welcome-check">
            <i className="bi bi-check-lg" />
          </div>
        </div>

        <div className="welcome-heading">
          <h1>Welcome to PaySplit, Paul</h1>
          <p>
            Your account has been created successfully.
            Let's personalize your profile and set up your
            salary pay-ins in under 2 minutes.
          </p>
        </div>

        <div className="welcome-steps">
          <article className="welcome-step welcome-step-active">
            <div className="welcome-step-label">
              <span className="welcome-step-number">
                <i className="bi bi-stars" />
                Step 1
              </span>
            </div>

            <h2>Profile &amp; Identity Verification</h2>
            <p>Biometric checks</p>
          </article>

          <article className="welcome-step">
            <div className="welcome-step-label">
              <span className="welcome-step-number welcome-step-muted">
                <i className="bi bi-stars" />
                Step 2
              </span>
            </div>

            <h2>Setup Checklist</h2>
            <p>Income, vaults &amp; rules</p>
          </article>
        </div>

        <div className="welcome-actions">
          <button
            type="button"
            className="welcome-dashboard-button"
            onClick={() => navigate('/dashboard')}
          >
            Go to Dashboard
          </button>

          <button
            type="button"
            className="welcome-kyc-button"
            onClick={() => navigate('/kyc')}
          >
            Continue to KYC
          </button>
        </div>
      </section>
    </AuthLayout>
  );
}
