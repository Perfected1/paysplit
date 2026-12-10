
import { useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

const steps = [
  {
    title: 'Sign up Account',
    description: 'Create your Paysplit account',
  },
  {
    title: 'Profile & Identity Verification',
    description: 'Verify using a government-issued ID',
  },
  {
    title: 'Setup Checklist',
    description: 'Add salary source and set your first rule.',
  },
];

export default function CompleteSetup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const currentStep = Math.min(3, Math.max(1, Number(params.get('step')) || 1));
  const progress = [34, 50, 100][currentStep - 1];

  function continueSetup() {
    if (currentStep === 1) {
      navigate('/kyc');
    } else if (currentStep === 2) {
      navigate('/setup-checklist');
    } else {
      navigate('/dashboard');
    }
  }

  return (
    <AuthLayout className="complete-setup-screen">
      <button
        type="button"
        className="setup-close"
        onClick={() => navigate('/dashboard')}
        aria-label="Close setup"
      >
        <i className="bi bi-x-lg" />
      </button>

      <section className="setup-content">
        <div className="setup-progress-visual">
          <div className="setup-progress-ring" style={{ '--progress': `${progress}%` } as React.CSSProperties}>
            <div>{progress}%</div>
          </div>
        </div>

        <div className="setup-heading">
          <h1>Complete Account Setup</h1>
          <p>
            Verify your account to upgrade to a Tier 2.
            Unlock splitting and get a dedicated account number
          </p>
        </div>

        <div className="setup-steps">
          {steps.map((step, index) => {
            const number = index + 1;
            const completed = number < currentStep;
            const active = number === currentStep;

            return (
              <div className={`setup-step ${active ? 'is-active' : ''} ${completed ? 'is-complete' : ''}`} key={step.title}>
                <div className="setup-step-top">
                  <span className="setup-step-number">
                    <i className="bi bi-stars" /> Step {number}
                  </span>
                  {(completed || active && currentStep === 3) && (
                    <span className="setup-done"><i className="bi bi-check-lg" /> Done</span>
                  )}
                </div>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </div>
            );
          })}
        </div>

        <button className="paysplit-primary setup-continue" onClick={continueSetup}>
          {currentStep === 1
            ? 'Continue to KYC'
            : currentStep === 2
              ? 'Continue to Setup Checklist'
              : 'Go To Dashboard'}
        </button>
      </section>
    </AuthLayout>
  );
}
