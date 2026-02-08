import { useState } from 'react';

function Monitoring() {
  const [monitoringData, setMonitoringData] = useState({
    soilMoisture: 65,
    temperature: 28,
    humidity: 72,
    ph: 6.8,
    nitrogen: 45,
    phosphorus: 35,
    potassium: 40
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'Soil moisture is low', time: '2 hours ago' },
    { id: 2, type: 'info', message: 'Optimal temperature detected', time: '1 hour ago' },
    { id: 3, type: 'warning', message: 'Nitrogen levels declining', time: '30 mins ago' }
  ]);

  return (
    <div className="page-container">
      <h1>Farm Monitoring</h1>

      <div className="monitoring-grid">
        <div className="monitor-card">
          <h3>Soil Moisture</h3>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${monitoringData.soilMoisture}%` }}></div>
          </div>
          <p>{monitoringData.soilMoisture}%</p>
          <span className="status">Good</span>
        </div>

        <div className="monitor-card">
          <h3>Temperature</h3>
          <p className="value">{monitoringData.temperature}°C</p>
          <span className="status">Optimal</span>
        </div>

        <div className="monitor-card">
          <h3>Humidity</h3>
          <p className="value">{monitoringData.humidity}%</p>
          <span className="status">High</span>
        </div>

        <div className="monitor-card">
          <h3>Soil pH</h3>
          <p className="value">{monitoringData.ph}</p>
          <span className="status">Neutral</span>
        </div>

        <div className="monitor-card">
          <h3>Nitrogen</h3>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${monitoringData.nitrogen}%` }}></div>
          </div>
          <p>{monitoringData.nitrogen}%</p>
        </div>

        <div className="monitor-card">
          <h3>Phosphorus</h3>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${monitoringData.phosphorus}%` }}></div>
          </div>
          <p>{monitoringData.phosphorus}%</p>
        </div>

        <div className="monitor-card">
          <h3>Potassium</h3>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${monitoringData.potassium}%` }}></div>
          </div>
          <p>{monitoringData.potassium}%</p>
        </div>
      </div>

      <div className="alerts-section">
        <h2>Active Alerts</h2>
        <div className="alerts-list">
          {alerts.map(alert => (
            <div key={alert.id} className={`alert alert-${alert.type}`}>
              <p><strong>{alert.type.toUpperCase()}:</strong> {alert.message}</p>
              <small>{alert.time}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="monitoring-actions">
        <button className="btn-primary">Configure Sensors</button>
        <button className="btn-secondary">View Historical Data</button>
        <button className="btn-secondary">Export Report</button>
      </div>
    </div>
  );
}

export default Monitoring;