import { useState } from 'react';

function Orders() {
  const [orders, setOrders] = useState([
    { 
      id: 'ORD001', 
      date: '2024-01-25', 
      product: 'Wheat - 50 tons', 
      seller: 'Farm A',
      total: '$7,500',
      status: 'Delivered',
      deliveryDate: '2024-01-26'
    },
    { 
      id: 'ORD002', 
      date: '2024-01-24', 
      product: 'Corn - 30 tons', 
      seller: 'Farm B',
      total: '$3,600',
      status: 'In Transit',
      deliveryDate: '2024-01-28'
    },
    { 
      id: 'ORD003', 
      date: '2024-01-23', 
      product: 'Rice - 40 tons', 
      seller: 'Farm C',
      total: '$8,000',
      status: 'Processing',
      deliveryDate: '2024-01-30'
    },
    { 
      id: 'ORD004', 
      date: '2024-01-22', 
      product: 'Vegetables - 100 crates', 
      seller: 'Farm D',
      total: '$2,000',
      status: 'Completed',
      deliveryDate: '2024-01-23'
    }
  ]);

  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return '#4CAF50';
      case 'In Transit': return '#2196F3';
      case 'Processing': return '#FF9800';
      case 'Completed': return '#4CAF50';
      default: return '#999';
    }
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(o => o.status === filterStatus);

  return (
    <div className="page-container">
      <h1>My Orders</h1>

      <div className="orders-controls">
        <select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="form-control"
        >
          <option value="all">All Orders</option>
          <option value="Completed">Completed</option>
          <option value="In Transit">In Transit</option>
          <option value="Processing">Processing</option>
          <option value="Delivered">Delivered</option>
        </select>
        <input 
          type="text" 
          placeholder="Search by Order ID..." 
          className="form-control"
        />
        <button className="btn-secondary">Search</button>
      </div>

      <div className="orders-summary">
        <div className="summary-card">
          <h3>Total Orders</h3>
          <p>{orders.length}</p>
        </div>
        <div className="summary-card">
          <h3>Total Spent</h3>
          <p>$21,100</p>
        </div>
        <div className="summary-card">
          <h3>Pending Delivery</h3>
          <p>2</p>
        </div>
        <div className="summary-card">
          <h3>Completed</h3>
          <p>2</p>
        </div>
      </div>

      <div className="orders-section">
        <h2>Order History</h2>
        {filteredOrders.length > 0 ? (
          <div className="orders-list">
            {filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <h3>{order.id}</h3>
                  <span className="order-status" style={{ color: getStatusColor(order.status) }}>
                    {order.status}
                  </span>
                </div>
                <p><strong>Date:</strong> {order.date}</p>
                <p><strong>Product:</strong> {order.product}</p>
                <p><strong>Seller:</strong> {order.seller}</p>
                <p><strong>Total:</strong> {order.total}</p>
                <p><strong>Expected Delivery:</strong> {order.deliveryDate}</p>
                <div className="order-actions">
                  <button className="btn-small">View Details</button>
                  <button className="btn-small">Track</button>
                  <button className="btn-small">Contact Seller</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No orders found with the selected filter.</p>
        )}
      </div>

      <button className="btn-primary">Continue Shopping</button>
    </div>
  );
}

export default Orders;