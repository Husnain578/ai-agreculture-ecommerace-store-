import { useState } from 'react';

function ProfitCalculator() {
  const [inputs, setInputs] = useState({
    cropName: 'Wheat',
    areaAcres: 5,
    seedCost: 500,
    fertilizerCost: 1500,
    pesticideCost: 800,
    laborCost: 2000,
    waterCost: 600,
    equipmentCost: 1000,
    expectedYield: 20,
    marketPrice: 150
  });

  const [results, setResults] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: parseFloat(value) || value });
  };

  const calculateProfit = () => {
    const totalCost = 
      inputs.seedCost + 
      inputs.fertilizerCost + 
      inputs.pesticideCost + 
      inputs.laborCost + 
      inputs.waterCost + 
      inputs.equipmentCost;

    const totalYield = inputs.expectedYield * inputs.areaAcres;
    const grossRevenue = totalYield * inputs.marketPrice;
    const netProfit = grossRevenue - totalCost;
    const profitMargin = ((netProfit / grossRevenue) * 100).toFixed(2);
    const roi = ((netProfit / totalCost) * 100).toFixed(2);

    setResults({
      totalCost: totalCost.toFixed(2),
      totalYield: totalYield.toFixed(2),
      grossRevenue: grossRevenue.toFixed(2),
      netProfit: netProfit.toFixed(2),
      profitMargin,
      roi,
      costPerUnit: (totalCost / totalYield).toFixed(2)
    });
  };

  return (
    <div className="page-container">
      <h1>Profit Calculator</h1>
      <p>Calculate your potential profit based on your farm inputs and market conditions</p>

      <div className="calculator-container">
        <div className="input-section">
          <h2>Enter Your Details</h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Crop Name:</label>
              <input 
                type="text" 
                name="cropName"
                value={inputs.cropName}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Area (Acres):</label>
              <input 
                type="number" 
                name="areaAcres"
                value={inputs.areaAcres}
                onChange={handleInputChange}
                step="0.1"
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Seed Cost ($):</label>
              <input 
                type="number" 
                name="seedCost"
                value={inputs.seedCost}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Fertilizer Cost ($):</label>
              <input 
                type="number" 
                name="fertilizerCost"
                value={inputs.fertilizerCost}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Pesticide Cost ($):</label>
              <input 
                type="number" 
                name="pesticideCost"
                value={inputs.pesticideCost}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Labor Cost ($):</label>
              <input 
                type="number" 
                name="laborCost"
                value={inputs.laborCost}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Water Cost ($):</label>
              <input 
                type="number" 
                name="waterCost"
                value={inputs.waterCost}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Equipment Cost ($):</label>
              <input 
                type="number" 
                name="equipmentCost"
                value={inputs.equipmentCost}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Expected Yield (tons/acre):</label>
              <input 
                type="number" 
                name="expectedYield"
                value={inputs.expectedYield}
                onChange={handleInputChange}
                step="0.1"
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Market Price ($/ton):</label>
              <input 
                type="number" 
                name="marketPrice"
                value={inputs.marketPrice}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
          </div>

          <button className="btn-primary btn-large" onClick={calculateProfit}>
            Calculate Profit
          </button>
        </div>

        {results && (
          <div className="results-section">
            <h2>Profit Analysis</h2>
            <div className="results-grid">
              <div className="result-card">
                <h3>Total Cost</h3>
                <p className="amount">${results.totalCost}</p>
              </div>

              <div className="result-card">
                <h3>Total Yield</h3>
                <p className="amount">{results.totalYield} tons</p>
              </div>

              <div className="result-card">
                <h3>Gross Revenue</h3>
                <p className="amount">${results.grossRevenue}</p>
              </div>

              <div className="result-card highlight">
                <h3>Net Profit</h3>
                <p className="amount profit">${results.netProfit}</p>
              </div>

              <div className="result-card">
                <h3>Profit Margin</h3>
                <p className="amount">{results.profitMargin}%</p>
              </div>

              <div className="result-card">
                <h3>ROI</h3>
                <p className="amount">{results.roi}%</p>
              </div>

              <div className="result-card">
                <h3>Cost per Unit</h3>
                <p className="amount">${results.costPerUnit}/ton</p>
              </div>

              <div className="result-card">
                <h3>Break-even Point</h3>
                <p className="amount">{(inputs.seedCost + inputs.fertilizerCost + inputs.pesticideCost + inputs.laborCost) / (inputs.expectedYield * inputs.marketPrice)}</p>
              </div>
            </div>

            <div className="profit-summary">
              <h3>Summary</h3>
              <p>
                With an investment of <strong>${results.totalCost}</strong> on <strong>{inputs.areaAcres} acres</strong>, 
                you can expect to earn <strong>${results.grossRevenue}</strong> in gross revenue, 
                resulting in a net profit of <strong>${results.netProfit}</strong>.
              </p>
              <p>This represents a profit margin of <strong>{results.profitMargin}%</strong> and ROI of <strong>{results.roi}%</strong>.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfitCalculator;