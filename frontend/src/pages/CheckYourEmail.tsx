
import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

export default function CheckYourEmail() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || '';
  const [code, setCode] = useState(['', '', '', '', '', '']);

  function updateDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(-1);

    setCode((current) =>
      current.map((item, i) => (i === index ? digit : item))
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (code.some((digit) => !digit)) return;

    navigate('/reset-password', {
      state: { email, code: code.join('') },
    });
  }

  return (
    <AuthLayout className="check-email-screen">
      <button
        type="button"
        className="auth-back-button"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        <i className="bi bi-arrow-left" />
      </button>

      <section className="check-email-content">
        <div className="auth-heading">
          <h1>Check Your Email</h1>
          <p>
            We have sent 6 digits code to{' '}
            <span className="verification-email">{email}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="verification-code-inputs">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label={`Verification digit ${index + 1}`}
                value={digit}
                onChange={(event) => updateDigit(index, event.target.value)}
                className="verification-code-input"
                required
              />
            ))}
          </div>

          <p className="resend-code">
            Didn't get a code?{' '}
            <button type="button">
              Click to resend
            </button>
          </p>

          <button type="submit" className="paysplit-primary">
            Verify Email
          </button>
        </form>
      </section>
    </AuthLayout>
  );
}
