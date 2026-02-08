import { useState } from 'react';

function ScamReport() {
  const [formData, setFormData] = useState({
    reportType: 'fraud',
    description: '',
    reporterName: '',
    reporterEmail: '',
    reporterPhone: '',
    attachments: null,
    severity: 'medium'
  });

  const [submitted, setSubmitted] = useState(false);
  const [recentReports, setRecentReports] = useState([
    { id: 1, type: 'Payment Fraud', date: '2024-01-25', status: 'Under Investigation', severity: 'High' },
    { id: 2, type: 'Fake Product', date: '2024-01-24', status: 'Resolved', severity: 'Medium' },
    { id: 3, type: 'Non-Delivery', date: '2024-01-23', status: 'Investigating', severity: 'Medium' },
    { id: 4, type: 'Quality Mismatch', date: '2024-01-22', status: 'Resolved', severity: 'Low' }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, attachments: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.reporterName || !formData.reporterEmail) {
      alert('Please fill in all required fields');
      return;
    }
    setSubmitted(true);
    alert('Report submitted successfully. Our team will review and take action.');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="page-container">
      <h1>Scam & Fraud Reporting</h1>

      <div className="scam-report-container">
        <div className="report-form-section">
          <h2>Report a Scam or Fraud</h2>
          <p>Help us maintain a safe platform by reporting suspicious activities</p>

          {submitted ? (
            <div className="success-message">
              <h3>✓ Report Submitted</h3>
              <p>Thank you for reporting. Our team will investigate and contact you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="scam-form">
              <div className="form-group">
                <label>Report Type:</label>
                <select 
                  name="reportType"
                  value={formData.reportType}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="fraud">Payment Fraud</option>
                  <option value="fake">Fake Product</option>
                  <option value="non-delivery">Non-Delivery</option>
                  <option value="quality">Quality Mismatch</option>
                  <option value="harassment">Harassment</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description:</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the issue in detail..."
                  className="form-control"
                  rows="5"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label>Severity:</label>
                <select 
                  name="severity"
                  value={formData.severity}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Name:</label>
                <input 
                  type="text" 
                  name="reporterName"
                  value={formData.reporterName}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Email:</label>
                <input 
                  type="email" 
                  name="reporterEmail"
                  value={formData.reporterEmail}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Phone:</label>
                <input 
                  type="tel" 
                  name="reporterPhone"
                  value={formData.reporterPhone}
                  onChange={handleInputChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Attach Evidence (Optional):</label>
                <input 
                  type="file" 
                  onChange={handleFileChange}
                  className="form-control"
                  accept="image/*,.pdf,.doc,.docx"
                />
                {formData.attachments && <p>Selected: {formData.attachments.name}</p>}
              </div>

              <label className="agreement">
                <input type="checkbox" required />
                I confirm this information is true to the best of my knowledge
              </label>

              <button type="submit" className="btn-primary">
                Submit Report
              </button>
            </form>
          )}
        </div>

        <div className="reports-section">
          <h2>Community Reports Status</h2>
          <p>Recent reports and their status</p>
          <table className="data-table">
            <thead>
              <tr>
                <th>Report Type</th>
                <th>Date</th>
                <th>Status</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map(report => (
                <tr key={report.id}>
                  <td>{report.type}</td>
                  <td>{report.date}</td>
                  <td>{report.status}</td>
                  <td>
                    <span className={`severity-${report.severity.toLowerCase()}`}>
                      {report.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="safety-tips">
        <h2>Stay Safe - Tips to Avoid Scams</h2>
        <ul>
          <li>Verify seller credentials before making payment</li>
          <li>Use secure payment methods only</li>
          <li>Check product photos and reviews carefully</li>
          <li>Report any suspicious activity immediately</li>
          <li>Never share personal banking details via chat</li>
          <li>Meet only in verified platform transactions</li>
        </ul>
      </div>
    </div>
  );
}

export default ScamReport;