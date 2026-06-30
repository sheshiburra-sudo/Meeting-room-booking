import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h3>Menu</h3>

      <Link to="/dashboard">Dashboard</Link>

      <Link to="/rooms">Meeting Rooms</Link>

      <Link to="/bookings">Bookings</Link>

      <Link to="/">Logout</Link>

    </div>
  );
}

export default Sidebar;