import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Student Dashboard</h2>

      <NavLink to="/">Home</NavLink>
      <NavLink to="/tasks">Tasks</NavLink>
      <NavLink to="/profile">Profile</NavLink>
    </nav>
  );
}

export default Navbar;