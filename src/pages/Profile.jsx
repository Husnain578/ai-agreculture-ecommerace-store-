import { useState } from 'react';

function Profile() {
  const [userProfile, setUserProfile] = useState({
    name: 'Raj Kumar',
    email: 'raj.kumar@farm.com',
    phone: '+91-9876543210',
    role: 'Farmer',
    location: 'Punjab, India',
    farmSize: '10 acres',
    yearsExperience: 15,
    specialization: 'Wheat & Corn'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userProfile);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    setUserProfile(formData);
    setIsEditing(false);
    alert('Profile updated successfully');
  };

  return (
    <div className="page-container">
      <h1>User Profile</h1>

      <div className="profile-container">
        <div className="profile-header">
          <div className="avatar">👨‍🌾</div>
          <h2>{userProfile.name}</h2>
          <p>{userProfile.role}</p>
        </div>

        <div className="profile-content">
          {isEditing ? (
            <form className="profile-form">
              <div className="form-group">
                <label>Name:</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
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
                />
              </div>

              <div className="form-group">
                <label>Phone:</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Location:</label>
                <input 
                  type="text" 
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Farm Size:</label>
                <input 
                  type="text" 
                  name="farmSize"
                  value={formData.farmSize}
                  onChange={handleInputChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Years of Experience:</label>
                <input 
                  type="number" 
                  name="yearsExperience"
                  value={formData.yearsExperience}
                  onChange={handleInputChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Specialization:</label>
                <input 
                  type="text" 
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  className="form-control"
                />
              </div>

              <div className="button-group">
                <button type="button" className="btn-primary" onClick={handleSave}>
                  Save Changes
                </button>
                <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-info">
              <div className="info-section">
                <h3>Personal Information</h3>
                <p><strong>Name:</strong> {userProfile.name}</p>
                <p><strong>Email:</strong> {userProfile.email}</p>
                <p><strong>Phone:</strong> {userProfile.phone}</p>
                <p><strong>Location:</strong> {userProfile.location}</p>
              </div>

              <div className="info-section">
                <h3>Farm Information</h3>
                <p><strong>Farm Size:</strong> {userProfile.farmSize}</p>
                <p><strong>Years of Experience:</strong> {userProfile.yearsExperience}</p>
                <p><strong>Specialization:</strong> {userProfile.specialization}</p>
              </div>

              <button className="btn-primary" onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <h3>Other Options</h3>
          <button className="btn-secondary">Change Password</button>
          <button className="btn-secondary">Notification Settings</button>
          <button className="btn-secondary">Download Data</button>
          <button className="btn-secondary">Delete Account</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;