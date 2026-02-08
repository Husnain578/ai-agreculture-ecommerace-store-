import { useState } from 'react';

function Marketplace() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Fresh Wheat', seller: 'Farm A', price: '$150/ton', quantity: '100 tons', rating: 4.5 },
    { id: 2, name: 'Organic Corn', seller: 'Farm B', price: '$120/ton', quantity: '50 tons', rating: 4.8 },
    { id: 3, name: 'Premium Rice', seller: 'Farm C', price: '$200/ton', quantity: '75 tons', rating: 4.7 },
    { id: 4, name: 'Fresh Vegetables', seller: 'Farm D', price: '$80/crate', quantity: '200 crates', rating: 4.6 }
  ]);

  const [filter, setFilter] = useState('all');

  const handleAddToCart = (productId) => {
    alert(`Product ${productId} added to cart`);
  };

  return (
    <div className="page-container">
      <h1>Agricultural Marketplace</h1>

      <div className="marketplace-controls">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="form-control"
        />
        <select className="form-control">
          <option value="all">All Products</option>
          <option value="grains">Grains</option>
          <option value="vegetables">Vegetables</option>
          <option value="fruits">Fruits</option>
          <option value="organic">Organic</option>
        </select>
        <button className="btn-secondary">Filter</button>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-header">
              <h3>{product.name}</h3>
              <span className="rating">⭐ {product.rating}</span>
            </div>
            <p><strong>Seller:</strong> {product.seller}</p>
            <p><strong>Price:</strong> {product.price}</p>
            <p><strong>Available:</strong> {product.quantity}</p>
            <div className="product-actions">
              <button className="btn-primary" onClick={() => handleAddToCart(product.id)}>
                Add to Cart
              </button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
        ))}
      </div>

      <div className="marketplace-footer">
        <p>Total Products Listed: {products.length}</p>
        <button className="btn-primary">View Cart</button>
      </div>
    </div>
  );
}

export default Marketplace;