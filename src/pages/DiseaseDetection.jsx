import { useState } from 'react';

function DiseaseDetection() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [detectionResult, setDetectionResult] = useState(null);
  const [recentDetections, setRecentDetections] = useState([
    { id: 1, date: '2024-01-25', disease: 'Leaf Rust', confidence: '92%', crop: 'Wheat' },
    { id: 2, date: '2024-01-24', disease: 'Powdery Mildew', confidence: '87%', crop: 'Corn' },
    { id: 3, date: '2024-01-23', disease: 'Early Blight', confidence: '95%', crop: 'Potato' }
  ]);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert('Please select an image first');
      return;
    }
    alert(`Analyzing image: ${selectedFile.name}. AI detection in progress...`);
    setDetectionResult({
      disease: 'Leaf Spot',
      confidence: 89,
      severity: 'Moderate',
      recommendation: 'Apply fungicide treatment immediately',
      treatmentCost: '$25 per hectare'
    });
  };

  return (
    <div className="page-container">
      <h1>AI Disease Detection</h1>

      <div className="detection-container">
        <div className="upload-section">
          <h2>Upload Crop Image</h2>
          <p>Upload a clear image of your crop to detect diseases using AI</p>
          
          <div className="file-upload">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleFileChange}
              className="form-control"
            />
            {selectedFile && <p>Selected: {selectedFile.name}</p>}
          </div>

          <button className="btn-primary" onClick={handleUpload}>
            Analyze Image
          </button>
        </div>

        {detectionResult && (
          <div className="detection-result">
            <h2>Detection Result</h2>
            <div className="result-card">
              <h3>Disease: {detectionResult.disease}</h3>
              <p><strong>Confidence:</strong> {detectionResult.confidence}%</p>
              <p><strong>Severity:</strong> {detectionResult.severity}</p>
              <p><strong>Recommendation:</strong> {detectionResult.recommendation}</p>
              <p><strong>Treatment Cost:</strong> {detectionResult.treatmentCost}</p>
              <button className="btn-secondary">Get More Information</button>
              <button className="btn-secondary">Order Treatment</button>
            </div>
          </div>
        )}
      </div>

      <div className="recent-section">
        <h2>Recent Detections</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Crop</th>
              <th>Disease</th>
              <th>Confidence</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {recentDetections.map(detection => (
              <tr key={detection.id}>
                <td>{detection.date}</td>
                <td>{detection.crop}</td>
                <td>{detection.disease}</td>
                <td>{detection.confidence}</td>
                <td><button className="btn-small">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DiseaseDetection;