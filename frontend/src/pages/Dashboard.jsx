import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("student"));

  const [grievances, setGrievances] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Academic",
    status: "Pending",
  });

  // Fetch all grievances on load
  useEffect(() => {
    fetchGrievances();
  }, []);

  const fetchGrievances = async () => {
    try {
      const res = await API.get("/grievances");
      setGrievances(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await API.put(`/grievances/${currentId}`, form);
        setMessage("✅ Grievance updated successfully!");
      } else {
        await API.post("/grievances", form);
        setMessage("✅ Grievance submitted successfully!");
      }
      setForm({ title: "", description: "", category: "Academic", status: "Pending" });
      setShowForm(false);
      setEditMode(false);
      fetchGrievances();
    } catch (err) {
      setMessage("❌ Error: " + err.response?.data?.message);
    }
  };

  const handleEdit = (g) => {
    setForm({
      title: g.title,
      description: g.description,
      category: g.category,
      status: g.status,
    });
    setCurrentId(g._id);
    setEditMode(true);
    setShowForm(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this grievance?")) return;
    try {
      await API.delete(`/grievances/${id}`);
      setMessage("🗑️ Grievance deleted.");
      fetchGrievances();
    } catch (err) {
      setMessage("❌ " + err.response?.data?.message);
    }
  };

  const handleSearch = async () => {
    if (!searchTitle.trim()) {
      fetchGrievances();
      return;
    }
    try {
      const res = await API.get(`/grievances/search?title=${searchTitle}`);
      setGrievances(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("student");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <h2>🎓 Grievance Portal</h2>
        <div>
          <span>Welcome, {student?.name} 👋</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        {message && <p className="success">{message}</p>}

        {/* Add Grievance Button */}
        <button
          className="btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditMode(false);
            setForm({ title: "", description: "", category: "Academic", status: "Pending" });
          }}
        >
          {showForm ? "❌ Cancel" : "➕ Add New Grievance"}
        </button>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="form-box">
            <h3>{editMode ? "✏️ Edit Grievance" : "📝 Submit New Grievance"}</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="title"
                placeholder="Grievance Title"
                value={form.title}
                onChange={handleChange}
                required
              />
              <textarea
                name="description"
                placeholder="Describe your grievance..."
                value={form.description}
                onChange={handleChange}
                rows={4}
                required
              />
              <select name="category" value={form.category} onChange={handleChange}>
                <option>Academic</option>
                <option>Hostel</option>
                <option>Transport</option>
                <option>Other</option>
              </select>
              {editMode && (
                <select name="status" value={form.status} onChange={handleChange}>
                  <option>Pending</option>
                  <option>Resolved</option>
                </select>
              )}
              <button type="submit" className="btn-primary">
                {editMode ? "Update Grievance" : "Submit Grievance"}
              </button>
            </form>
          </div>
        )}

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search by title..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
          <button onClick={handleSearch} className="btn-primary">Search</button>
          <button onClick={() => { setSearchTitle(""); fetchGrievances(); }} className="btn-secondary">
            Reset
          </button>
        </div>

        {/* Grievances List */}
        <h3>📋 My Grievances ({grievances.length})</h3>

        {grievances.length === 0 ? (
          <p className="no-data">No grievances found. Submit your first grievance!</p>
        ) : (
          <div className="grievance-list">
            {grievances.map((g) => (
              <div key={g._id} className="grievance-card">
                <div className="card-header">
                  <h4>{g.title}</h4>
                  <span className={`badge ${g.status === "Resolved" ? "badge-green" : "badge-orange"}`}>
                    {g.status}
                  </span>
                </div>
                <p className="description">{g.description}</p>
                <div className="card-footer">
                  <span>📂 {g.category}</span>
                  <span>📅 {new Date(g.date).toLocaleDateString()}</span>
                  <div className="card-actions">
                    <button onClick={() => handleEdit(g)} className="btn-edit">✏️ Edit</button>
                    <button onClick={() => handleDelete(g._id)} className="btn-delete">🗑️ Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
