import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';

type AppProps = {
  children: ReactNode;
};

export default function App({ children }: AppProps) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="dot" aria-hidden="true" />
          <span className="title">Mise Cook</span>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Overview
          </Link>
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
