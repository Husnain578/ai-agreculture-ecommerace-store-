import { useState } from 'react';

function BuyerDashboard() {
  const [orders, setOrders] = useState([
    { id: 1, seller: 'Farm A', product: 'Wheat', amount: 50, price: '$500', status: 'Delivered' },
    { id: 2, seller: 'Farm B', product: 'Corn', amount: 30, price: '$300', status: 'In Transit' }
  ]);

  return (
    <div className="page-container">
      <h1>Buyer Dashboard</h1>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Purchase History</h3>
          <p>Total Orders: {orders.length}</p>
          <p>Total Spent: $800</p>
          <p>Avg Order: $400</p>
        </div>

        <div className="dashboard-card">
          <h3>Saved Suppliers</h3>
          <p>Trusted Farms: 5</p>
          <p>New Offers: 3</p>
          <button className="btn-secondary">View All</button>
        </div>

        <div className="dashboard-card">
          <h3>Available Products</h3>
          <p>Fresh Produce: 45 listings</p>
          <p>Organic Items: 12 listings</p>
          <button className="btn-secondary">Browse Now</button>
        </div>
      </div>

      <div className="orders-section">
        <h2>Recent Orders</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Seller</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.seller}</td>
                <td>{order.product}</td>
                <td>{order.amount}</td>
                <td>{order.price}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn-primary">Browse Marketplace</button>
    </div>
  );
}

export default BuyerDashboard;