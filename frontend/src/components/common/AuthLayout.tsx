
import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export default function AuthLayout({
  children,
  header,
  footer,
  className = '',
}: AuthLayoutProps) {
  return (
    <div className="app-viewport">
      <section className={`auth-screen ${className}`.trim()}>
        {header && (
          <header className="auth-topbar">
            {header}
          </header>
        )}

        <main className="auth-main">
          {children}
        </main>

        {footer && (
          <footer className="auth-bottom">
            {footer}
          </footer>
        )}
      </section>
    </div>
  );
}
