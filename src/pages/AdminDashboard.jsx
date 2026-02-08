import { useState } from 'react';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 1250,
    totalTransactions: 3450,
    platformRevenue: '$125,000',
    activeListings: 890
  });

  const [reports, setReports] = useState([
    { id: 1, type: 'Fraud Report', date: '2024-01-25', status: 'Under Review' },
    { id: 2, type: 'Product Quality', date: '2024-01-24', status: 'Resolved' },
    { id: 3, type: 'Scam Complaint', date: '2024-01-23', status: 'Investigating' }
  ]);

  return (
    <div className="page-container">
      <h1>Admin Dashboard</h1>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Transactions</h3>
          <p className="stat-number">{stats.totalTransactions}</p>
        </div>
        <div className="stat-card">
          <h3>Revenue</h3>
          <p className="stat-number">{stats.platformRevenue}</p>
        </div>
        <div className="stat-card">
          <h3>Active Listings</h3>
          <p className="stat-number">{stats.activeListings}</p>
        </div>
      </div>

      <div className="admin-section">
        <h2>Recent Reports & Issues</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Report Type</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report.id}>
                <td>{report.type}</td>
                <td>{report.date}</td>
                <td>{report.status}</td>
                <td><button className="btn-small">Review</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-actions">
        <button className="btn-primary">View All Users</button>
        <button className="btn-secondary">Manage Listings</button>
        <button className="btn-secondary">System Settings</button>
        <button className="btn-secondary">Generate Reports</button>
      </div>
    </div>
  );
}

export default AdminDashboard;