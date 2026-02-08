import { useState } from 'react';

function CropRecommendation() {
  const [recommendations, setRecommendations] = useState([
    { id: 1, crop: 'Wheat', reason: 'Optimal soil pH and temperature', yield: 'High', season: 'Winter' },
    { id: 2, crop: 'Corn', reason: 'Good rainfall expected', yield: 'Very High', season: 'Summer' },
    { id: 3, crop: 'Rice', reason: 'Adequate water availability', yield: 'High', season: 'Monsoon' }
  ]);

  const [formData, setFormData] = useState({
    soilType: 'loamy',
    ph: 6.5,
    rainfall: 800,
    temperature: 25,
    irrigation: 'available'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleGetRecommendations = () => {
    alert('Fetching AI recommendations based on your parameters...');
  };

  return (
    <div className="page-container">
      <h1>AI Crop Recommendation</h1>

      <div className="recommendation-container">
        <div className="input-section">
          <h2>Enter Your Farm Details</h2>
          <form className="form-grid">
            <div className="form-group">
              <label>Soil Type:</label>
              <select 
                name="soilType" 
                value={formData.soilType}
                onChange={handleInputChange}
                className="form-control"
              >
                <option value="loamy">Loamy</option>
                <option value="clay">Clay</option>
                <option value="sandy">Sandy</option>
                <option value="silt">Silt</option>
              </select>
            </div>

            <div className="form-group">
              <label>Soil pH:</label>
              <input 
                type="number" 
                name="ph"
                value={formData.ph}
                onChange={handleInputChange}
                step="0.1"
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Rainfall (mm):</label>
              <input 
                type="number" 
                name="rainfall"
                value={formData.rainfall}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Temperature (°C):</label>
              <input 
                type="number" 
                name="temperature"
                value={formData.temperature}
                onChange={handleInputChange}
                step="0.1"
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Irrigation:</label>
              <select 
                name="irrigation"
                value={formData.irrigation}
                onChange={handleInputChange}
                className="form-control"
              >
                <option value="available">Available</option>
                <option value="limited">Limited</option>
                <option value="none">None</option>
              </select>
            </div>
          </form>
          <button className="btn-primary" onClick={handleGetRecommendations}>
            Get Recommendations
          </button>
        </div>

        <div className="recommendations-section">
          <h2>Recommended Crops</h2>
          {recommendations.length > 0 ? (
            <div className="recommendations-list">
              {recommendations.map(rec => (
                <div key={rec.id} className="recommendation-card">
                  <h3>{rec.crop}</h3>
                  <p><strong>Reason:</strong> {rec.reason}</p>
                  <p><strong>Expected Yield:</strong> {rec.yield}</p>
                  <p><strong>Best Season:</strong> {rec.season}</p>
                  <button className="btn-secondary">Learn More</button>
                </div>
              ))}
            </div>
          ) : (
            <p>Enter your farm details and click "Get Recommendations" to see AI-powered suggestions.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CropRecommendation;