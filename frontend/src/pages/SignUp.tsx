
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

export default function SignUp() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate('/check-email', {
      state: { email, firstName, lastName },
    });
  }

  return (
    <AuthLayout className="signup-screen">
      <div className="signup-topbar">
        <button
          type="button"
          className="auth-back-button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <i className="bi bi-arrow-left" />
        </button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <section className="signup-content">
        <div className="auth-heading">
          <h1>Create Account</h1>
          <p>Enter your details, to create your account</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="first-name">
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              className="paysplit-input"
              placeholder="e.g John"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              autoComplete="given-name"
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="last-name">
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              className="paysplit-input"
              placeholder="e.g John"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              autoComplete="family-name"
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="signup-email">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              className="paysplit-input"
              placeholder="e.g John@gmail.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <button type="submit" className="paysplit-primary">
            Sign Up
          </button>
        </form>
      </section>
    </AuthLayout>
  );
}
