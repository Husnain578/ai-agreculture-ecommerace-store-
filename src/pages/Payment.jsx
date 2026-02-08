import { useState } from 'react';

function Payment() {
  const [cartTotal, setCartTotal] = useState(12500);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
    bankAccount: ''
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmitPayment = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }
    setOrderPlaced(true);
    alert('Payment successful! Order placed.');
  };

  if (orderPlaced) {
    return (
      <div className="page-container">
        <div className="payment-success">
          <h1>✅ Order Placed Successfully</h1>
          <p>Your order has been confirmed and is being processed.</p>
          <div className="success-details">
            <p><strong>Order Total:</strong> ${cartTotal}</p>
            <p><strong>Email Confirmation:</strong> {formData.email}</p>
            <p><strong>Delivery Address:</strong> {formData.address}</p>
            <p>You will receive tracking details shortly.</p>
          </div>
          <button className="btn-primary" onClick={() => window.location.href = '/'}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>Payment</h1>

      <div className="payment-container">
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            <p><strong>Subtotal:</strong> ${cartTotal}</p>
            <p><strong>Shipping:</strong> $100</p>
            <p><strong>Tax:</strong> $1,260</p>
            <hr />
            <p className="total"><strong>Total:</strong> ${cartTotal + 100 + 1260}</p>
          </div>
        </div>

        <form onSubmit={handleSubmitPayment} className="payment-form">
          <h2>Billing Information</h2>

          <div className="form-group">
            <label>Full Name:</label>
            <input 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Delivery Address:</label>
            <textarea 
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              required
            ></textarea>
          </div>

          <h3>Payment Method</h3>
          <div className="payment-methods">
            <label>
              <input 
                type="radio" 
                value="card" 
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit/Debit Card
            </label>
            <label>
              <input 
                type="radio" 
                value="upi" 
                checked={paymentMethod === 'upi'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI
            </label>
            <label>
              <input 
                type="radio" 
                value="bank" 
                checked={paymentMethod === 'bank'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Bank Transfer
            </label>
          </div>

          {paymentMethod === 'card' && (
            <>
              <div className="form-group">
                <label>Card Number:</label>
                <input 
                  type="text" 
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  className="form-control"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date:</label>
                  <input 
                    type="text" 
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>CVV:</label>
                  <input 
                    type="text" 
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    className="form-control"
                  />
                </div>
              </div>
            </>
          )}

          {paymentMethod === 'upi' && (
            <div className="form-group">
              <label>UPI ID:</label>
              <input 
                type="text" 
                name="upiId"
                value={formData.upiId}
                onChange={handleInputChange}
                placeholder="yourname@upi"
                className="form-control"
              />
            </div>
          )}

          {paymentMethod === 'bank' && (
            <div className="form-group">
              <label>Account Number:</label>
              <input 
                type="text" 
                name="bankAccount"
                value={formData.bankAccount}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
          )}

          <div className="payment-terms">
            <label>
              <input type="checkbox" required />
              I agree to the Terms and Conditions
            </label>
          </div>

          <button type="submit" className="btn-primary btn-large">
            Complete Payment - ${cartTotal + 100 + 1260}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Payment;