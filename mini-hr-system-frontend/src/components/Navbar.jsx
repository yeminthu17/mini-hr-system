import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="nav-logo">
        <img 
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="HR Logo"
          className="logo-img"
        />
        <span>HR System</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/payroll">Payroll</Link>
      </div>

    </nav>
  );
}
