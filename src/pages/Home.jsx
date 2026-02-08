function Home() {
  return (
    <div className="page-container">
      <h1>Welcome to AI Agriculture Store</h1>
      <p>Your platform for smart farming solutions</p>
      <div className="home-content">
        <div className="feature-card">
          <h2>For Farmers</h2>
          <p>Get crop recommendations, disease detection, and market prices in real-time</p>
          <button>Explore Farmer Tools</button>
        </div>
        <div className="feature-card">
          <h2>For Buyers</h2>
          <p>Access fresh produce directly from farms with quality assurance</p>
          <button>Browse Marketplace</button>
        </div>
        <div className="feature-card">
          <h2>For Admins</h2>
          <p>Manage platform, monitor activities, and ensure fair trading</p>
          <button>Admin Panel</button>
        </div>
      </div>
      <div className="home-features">
        <h3>Key Features</h3>
        <ul>
          <li>AI-powered crop recommendations</li>
          <li>Disease detection system</li>
          <li>Real-time market monitoring</li>
          <li>Profit calculator for farmers</li>
          <li>Direct farmer-buyer connection</li>
          <li>Scam reporting system</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;