import React, { useEffect, useState } from "react";
import "./UsersPage.css";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [gridView, setGridView] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        alert("⚠️ Failed to fetch users. Ensure backend is running on port 3001.");
      });
  }, []);

  useEffect(() => {
    const searchText = search.toLowerCase();
    setFiltered(
      users.filter(
        (user) =>
          user.name?.toLowerCase().includes(searchText) ||
          user.username?.toLowerCase().includes(searchText)
      )
    );
  }, [search, users]);

  return (
    <div className="users-container">
      <h1>👥 Registered Users</h1>

      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Search by name or username..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="toggle-btn" onClick={() => setGridView(!gridView)}>
          {gridView ? "Switch to Table View" : "Switch to Card View"}
        </button>
      </div>

      {gridView ? (
        // 🌟 GRID VIEW
        <div className="user-grid">
          {filtered.map((user, i) => (
            <div
              key={user.id || i}
              className="user-card"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <img
                src={
                  user.profile_photo
                    ? `http://localhost:3001/uploads/${user.profile_photo}`
                    : "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                }
                alt="Profile"
              />
              <h3>{user.name || "Unknown User"}</h3>
              <p>
                <strong>Username:</strong> {user.username}
              </p>
              <p>
                <strong>Email:</strong> {user.email || "-"}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone || "-"}
              </p>
              <p>
                <strong>DOB:</strong> {user.dob || "-"}
              </p>
              <p
                className={
                  !user.address || user.address.trim() === ""
                    ? "no-address"
                    : ""
                }
              >
                <strong>Address:</strong>{" "}
                {user.address && user.address.trim() !== ""
                  ? user.address
                  : "Not mentioned"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        // 📋 TABLE VIEW
        <table className="user-table">
          <thead>
            <tr>
              <th>Profile</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>DOB</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => (
              <tr key={user.id || i}>
                <td>
                  <img
                    src={
                      user.profile_photo
                        ? `http://localhost:3001/uploads/${user.profile_photo}`
                        : "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    }
                    alt="Profile"
                    className="table-img"
                  />
                </td>
                <td>{user.name || "Unknown"}</td>
                <td>{user.username}</td>
                <td>{user.email || "-"}</td>
                <td>{user.phone || "-"}</td>
                <td>{user.dob || "-"}</td>
                <td className={!user.address || user.address.trim() === "" ? "no-address" : ""}>
                  {user.address && user.address.trim() !== "" ? user.address : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <footer className="footer">
        © 2025 CIT Database Portal | Designed by Aanirudh 💫
      </footer>
    </div>
  );
};

export default UsersPage;
