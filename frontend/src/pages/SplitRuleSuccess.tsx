import { useLocation, useNavigate } from 'react-router-dom';
import './SplitRules.css';

export default function SplitRuleSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const ruleName = location.state?.ruleName || 'Your new rule';

  return (
    <div className="split-success-page">
      <div className="split-success-icon">
        <i className="bi bi-check-lg" />
      </div>

      <h1>Split Rule Created Successfully</h1>
      <p>
        <strong>{ruleName}</strong> has been saved. You can manage this rule
        from your Split Rules page.
      </p>

      <button
        className="split-primary-button"
        onClick={() => navigate('/split-rules')}
      >
        Close
      </button>

      <button
        className="split-secondary-button"
        onClick={() => navigate('/dashboard')}
      >
        Go Home
      </button>
    </div>
  );
}