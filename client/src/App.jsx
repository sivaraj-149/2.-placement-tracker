
import { useEffect, useState } from "react";
import { getApplications, addApplication, deleteApplication, updateApplication } from "./api/applicationApi";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [filterStatus, setFilterStatus] = useState("All");

  const [companyError, setCompanyError] = useState("");
  const [roleError, setRoleError] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

    // Remove extra spaces
    const trimmedCompany = company.trim();
    const trimmedRole = role.trim();

    let hasError = false;

    // Validate company
    if (!trimmedCompany) {
      setCompanyError("Company name is required");
      hasError = true;
    } else {
      setCompanyError("");
    }

    // Validate role
    if (!trimmedRole) {
      setRoleError("Job role is required");
      hasError = true;
    } else {
      setRoleError("");
    }

    // Stop if validation fails
    if (hasError) return;

    const applicationData = {
      company: trimmedCompany,
      role: trimmedRole,
      status
    };

    try {
      if (editingId) {
        await updateApplication(editingId, applicationData);
      } else {
        await addApplication(applicationData);
      }

      const response = await getApplications();
      setApplications(response.data);

      setCompany("");
      setRole("");
      setStatus("Applied");
      setEditingId(null);
      setCompanyError("");
      setRoleError("");

    } catch (error) {
      console.error("Error saving application:", error);
    }
  };


  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );
    if (!confirmed) return;

    try {
      await deleteApplication(id);
      setApplications((prevApplications) =>
        prevApplications.filter((app) => app._id != id)
      );
    } catch (error) {
      console.error("Error deleting application: ", error);
    }
  };

  const handleEdit = (app) => {
    setEditingId(app._id);
    setCompany(app.company);
    setRole(app.role);
    setStatus(app.status);
  };


  useEffect(() => {
    getApplications()
      .then((response) => {
        setApplications(response.data);
        setError("");
      })
      .catch((error) => {
        console.error("Error fetching applications:", error);
        setError("Unable to connect to server. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch = app.company.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = filterStatus === "All" || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>Placement<span>Tracker</span></h2>

        <nav>
          <p className="active">Dashboard</p>
          <p>Applications</p>
        </nav>

        <div className="sidebar-bottom">
          <p>MERN Stack Project</p>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Track and manage your job applications.</p>
          </div>

          <div className="profile">S</div>
        </header>

        <section className="stats-grid">

          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{total}</h2>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{applied}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviews}</h2>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{selected}</h2>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{rejected}</h2>
          </div>

        </section>

        <section className="form-section">
          <h2>Add New Application</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}

            />
            <p className="error">{companyError}</p>

            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}

            />
            <p className="error">{roleError}</p>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <button type="submit">
              {editingId ? "Update Application" : "Add Application"}
            </button>
          </form>
        </section>

        <section className="applications-section">

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          <input type="text" placeholder="search company" value={search} onChange={(e) => setSearch(e.target.value)} />

          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Your latest job applications</p>
            </div>
          </div>

          {loading ? (
            <p>Loading applications...</p>
          ) : error ? (
            <p>{error}</p>
          ) : applications.length === 0 ? (
            <p>No applications found.</p>
          ) : (
            <div className="application-list">

              {filteredApplications.map((app) => (
                <div className="application-card" key={app._id}>

                  <div className="company-icon">
                    {app.company.charAt(0).toUpperCase()}
                  </div>

                  <div className="application-info">
                    <h3>{app.company}</h3>
                    <p>{app.role}</p>
                  </div>

                  <span className={`status ${app.status.toLowerCase()}`}>
                    {app.status}
                  </span>

                  <button onClick={() => handleEdit(app)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(app._id)}>
                    Delete
                  </button>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
