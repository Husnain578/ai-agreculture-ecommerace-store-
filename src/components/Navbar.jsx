import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🌾 AI Agriculture Store
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/farmer-dashboard" className="nav-link">Farmer Dashboard</Link>
          <Link to="/buyer-dashboard" className="nav-link">Buyer Dashboard</Link>
          <Link to="/admin-dashboard" className="nav-link">Admin Dashboard</Link>
          <Link to="/marketplace" className="nav-link">Marketplace</Link>
          <Link to="/crop-recommendation" className="nav-link">Crop Recommendation</Link>
          <Link to="/disease-detection" className="nav-link">Disease Detection</Link>
          <Link to="/monitoring" className="nav-link">Monitoring</Link>
          <Link to="/profile" className="nav-link">Profile</Link>
          <Link to="/orders" className="nav-link">Orders</Link>
          <Link to="/payment" className="nav-link">Payment</Link>
          <Link to="/scam-report" className="nav-link">Scam Report</Link>
          <Link to="/profit-calculator" className="nav-link">Profit Calculator</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;