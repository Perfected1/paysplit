
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate('/check-email', { state: { email } });
  }

  return (
    <AuthLayout className="forgot-password-screen">
      <button
        type="button"
        className="auth-back-button"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        <i className="bi bi-arrow-left" />
      </button>

      <section className="forgot-password-content">
        <div className="auth-heading">
          <h1>Forgot Password</h1>
          <p>Enter your registered email to reset password</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="forgot-email">
              Email
            </label>
            <input
              id="forgot-email"
              type="email"
              className="paysplit-input"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <button type="submit" className="paysplit-primary">
            Continue
          </button>
        </form>
      </section>
    </AuthLayout>
  );
}
