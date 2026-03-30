import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/teams", label: "Teams" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
          <Link
            to="/"
            className="font-heading text-xl font-bold tracking-tight"
          >
            RPN
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === l.to
                    ? "text-primary"
                    : "text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {user && (
                  <span className="text-sm text-muted-foreground">
                    {user.name ?? user.email}
                  </span>
                )}
                <Link
                  to="/blog/create"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Write
                </Link>
                <button
                  onClick={() => logout()}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium text-primary hover:underline"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden border-t border-border bg-background px-4 pb-4">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMenuOpen(false)}
                className={`block py-3 text-sm font-medium border-b border-border ${
                  location.pathname === l.to
                    ? "text-primary"
                    : "text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link
                  to="/blog/create"
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm font-medium text-primary"
                >
                  Write a Post
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="block py-3 text-sm text-muted-foreground"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm font-medium text-primary"
              >
                Login
              </Link>
            )}
          </nav>
        )}
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-heading text-lg font-bold mb-4">RPN</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Building world-class games and software from Indonesia since
                2022.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold mb-4">
                Company
              </h4>
              <div className="flex flex-col gap-2">
                <Link
                  to="/about"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  About Us
                </Link>
                <Link
                  to="/teams"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Teams
                </Link>
                <Link
                  to="/contact"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold mb-4">
                Products
              </h4>
              <div className="flex flex-col gap-2">
                <span className="text-sm text-muted-foreground">
                  Realm of Valor
                </span>
                <span className="text-sm text-muted-foreground">
                  MetroForge
                </span>
                <span className="text-sm text-muted-foreground">
                  Nova Strike
                </span>
                <span className="text-sm text-muted-foreground">GemQuest</span>
              </div>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold mb-4">
                Services
              </h4>
              <div className="flex flex-col gap-2">
                <span className="text-sm text-muted-foreground">
                  Web Development
                </span>
                <span className="text-sm text-muted-foreground">
                  App Development
                </span>
                <span className="text-sm text-muted-foreground">
                  Cybersecurity
                </span>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © 2025 RPN. All rights reserved.
            </p>
            <div className="flex gap-4">
              <span className="text-xs text-muted-foreground">
                Bandung HQ · Jakarta Branch
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
