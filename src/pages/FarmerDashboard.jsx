import { useState } from 'react';

function FarmerDashboard() {
  const [crops, setCrops] = useState([
    { id: 1, name: 'Wheat', area: '5 acres', status: 'Growing' },
    { id: 2, name: 'Corn', area: '3 acres', status: 'Ready for harvest' }
  ]);

  return (
    <div className="page-container">
      <h1>Farmer Dashboard</h1>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Quick Stats</h3>
          <p>Total Land: 8 acres</p>
          <p>Active Crops: {crops.length}</p>
          <p>Total Revenue: $5,200</p>
        </div>

        <div className="dashboard-card">
          <h3>Weather Alert</h3>
          <p>Current: 28°C, Sunny</p>
          <p>Forecast: Rain expected in 3 days</p>
          <button className="btn-secondary">View Details</button>
        </div>

        <div className="dashboard-card">
          <h3>Market Prices</h3>
          <p>Wheat: $150 per ton</p>
          <p>Corn: $120 per ton</p>
          <button className="btn-secondary">View All</button>
        </div>
      </div>

      <div className="crops-section">
        <h2>My Crops</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Crop Name</th>
              <th>Area</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {crops.map(crop => (
              <tr key={crop.id}>
                <td>{crop.name}</td>
                <td>{crop.area}</td>
                <td>{crop.status}</td>
                <td><button className="btn-small">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn-primary">Add New Crop</button>
    </div>
  );
}

export default FarmerDashboard;