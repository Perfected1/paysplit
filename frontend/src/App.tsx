
import { useRef, useState, type FormEvent, type KeyboardEvent, type ClipboardEvent } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from 'react-router-dom'
import './App.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('Authentication will be connected to the backend next.')
  }

  return (
    <main className="login-screen">
      <div className="login-page">
        <header className="login-header">
          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </header>

        <section className="login-content">
          <div className="login-heading">
            <h1>Welcome back!</h1>
            <p>Enter your details, to log in to your account</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                id="email"
                type="email"
                className="form-control paysplit-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control paysplit-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                </button>
              </div>
            </div>

            <div className="forgot-password">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button type="submit" className="btn paysplit-primary w-100">
              Login
            </button>

            {message && <p className="login-feedback">{message}</p>}
          </form>

          <button type="button" className="biometric-button" aria-label="Biometric login">
            <i className="bi bi-fingerprint" />
          </button>
        </section>

        <footer className="login-footer">
          Not Progress? <Link to="/switch-account">Switch Account</Link>
        </footer>
      </div>
    </main>
  )
}

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate('/forgot-password/check-email', { state: { email } })
  }

  return (
    <main className="login-screen">
      <div className="login-page auth-page">
        <header className="auth-header">
          <Link to="/" className="back-button" aria-label="Back to login">
            <i className="bi bi-arrow-left" />
          </Link>
        </header>

        <section className="auth-content">
          <div className="auth-heading">
            <h1>Forgot Password</h1>
            <p>Enter your registered email to reset password</p>
          </div>

          <form onSubmit={handleContinue}>
            <div className="mb-4">
              <label htmlFor="recovery-email" className="form-label">
                Email
              </label>
              <input
                id="recovery-email"
                type="email"
                className="form-control paysplit-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn paysplit-primary w-100">
              Continue
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

function CheckYourEmail() {
  const location = useLocation()
  const navigate = useNavigate()

  const email = location.state?.email || 'your email'
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [message, setMessage] = useState('')
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)

    const updatedOtp = [...otp]
    updatedOtp[index] = digit
    setOtp(updatedOtp)
    setMessage('')

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }

    if (event.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    const pasted = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6)

    if (!pasted) return

    event.preventDefault()

    const updatedOtp = [...otp]

    pasted.split('').forEach((digit, index) => {
      updatedOtp[index] = digit
    })

    setOtp(updatedOtp)
    inputRefs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const handleVerify = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (otp.some((digit) => !digit)) {
      setMessage('Please enter the complete verification code.')
      return
    }

    setMessage('OTP verification will be connected to the backend next.')
  }

  const handleResend = () => {
    setOtp(['', '', '', '', '', ''])
    setMessage('A new verification code will be requested from the backend.')
    inputRefs.current[0]?.focus()
  }

  return (
    <main className="login-screen">
      <div className="login-page auth-page">
        <header className="auth-header">
          <Link
            to="/forgot-password"
            className="back-button"
            aria-label="Back to forgot password"
          >
            <i className="bi bi-arrow-left" />
          </Link>
        </header>

        <section className="auth-content otp-content">
          <div className="auth-heading">
            <h1>Check Your Email</h1>
            <p>
              We have sent a 6 digits code to{' '}
              <span className="otp-email">{email}</span>
            </p>
          </div>

          <form onSubmit={handleVerify}>
            <div className="otp-inputs" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    inputRefs.current[index] = element
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  className="form-control otp-input"
                  value={digit}
                  aria-label={`Verification digit ${index + 1}`}
                  onChange={(event) =>
                    handleOtpChange(index, event.target.value)
                  }
                  onKeyDown={(event) => handleKeyDown(index, event)}
                />
              ))}
            </div>

            <p className="otp-resend">
              Didn't get a code?{' '}
              <button type="button" onClick={handleResend}>
                Click to resend.
              </button>
            </p>

            <button type="submit" className="btn paysplit-primary w-100">
              Verify Email
            </button>

            {message && <p className="login-feedback">{message}</p>}
          </form>
        </section>
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/forgot-password/check-email"
          element={<CheckYourEmail />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
