import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Profile.css"; // optional if you want styling

const Profile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    address: "",
  });
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all profiles from backend
  const getProfiles = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/getProfiles");
      setProfiles(res.data);
    } catch (error) {
      console.error("Error fetching profiles:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add a new profile
  const addProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/addProfile", formData);
      alert(res.data.message);
      setFormData({ name: "", email: "", age: "", address: "" });
      getProfiles();
    } catch (error) {
      console.error("Error adding profile:", error);
    }
  };

  // Delete a profile
  const deleteProfile = async (id) => {
    if (window.confirm("Are you sure you want to delete this profile?")) {
      try {
        const res = await axios.delete(`http://localhost:5000/api/deleteProfile/${id}`);
        alert(res.data.message);
        getProfiles();
      } catch (error) {
        console.error("Error deleting profile:", error);
      }
    }
  };

  // Load all profiles on component mount
  useEffect(() => {
    getProfiles();
  }, []);

  return (
    <div className="profile-container">
      <h1>Profile Management</h1>

      {/* Add Profile Form */}
      <form className="profile-form" onSubmit={addProfile}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          required
        />
        <button type="submit">Add Profile</button>
      </form>

      <hr />

      {/* Show All Profiles */}
      <h2>All Profiles</h2>
      {loading ? (
        <p>Loading profiles...</p>
      ) : profiles.length === 0 ? (
        <p>No profiles found</p>
      ) : (
        <table className="profile-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.age}</td>
                <td>{p.address}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteProfile(p._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Profile;
