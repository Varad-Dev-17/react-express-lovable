import { Link, useLocation } from "@tanstack/react-router";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const location = useLocation();
  const isActive = (p) => location.pathname === p;

  return (
    <nav className="navbar navbar-expand-lg border-bottom shadow-sm sticky-top app-navbar">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
          <span className="brand-logo">U</span>
          <span>UserAdmin</span>
        </Link>
        <div className="d-flex align-items-center gap-2 ms-auto">
          <Link
            to="/"
            className={`btn btn-sm ${isActive("/") ? "btn-primary" : "btn-outline-primary"}`}
          >
            Users
          </Link>
          <Link
            to="/add"
            className={`btn btn-sm ${isActive("/add") ? "btn-primary" : "btn-outline-primary"}`}
          >
            + Add User
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
