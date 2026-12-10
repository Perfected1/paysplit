
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Authentication will be connected to the backend.
  }

  return (
    <AuthLayout
      className="login-screen"
      footer={
        <p className="login-footer">
          Not Progress? <Link to="/switch-account">Switch Account</Link>
        </p>
      }
    >
      <div className="login-top-prompt">
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </div>

      <section className="login-content">
        <div className="login-heading">
          <h1>Welcome back!</h1>
          <p>Enter your emails, to log in to your account</p>
        </div>

        <form className="auth-form login-form" onSubmit={handleSubmit}>
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              className="paysplit-input"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-form-group login-password-group">
            <label className="auth-label" htmlFor="login-password">
              Password
            </label>

            <div className="password-wrapper">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="paysplit-input"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
              </button>
            </div>
          </div>

          <div className="login-forgot">
            <Link to="/forgot-password">Forget password</Link>
          </div>

          <button type="submit" className="paysplit-primary">
            Login
          </button>
        </form>

        <button
          type="button"
          className="login-biometric"
          aria-label="Biometric sign in"
        >
          <i className="bi bi-person-bounding-box" />
        </button>
      </section>
    </AuthLayout>
  );
}
