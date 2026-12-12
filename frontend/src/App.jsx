
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Search,
  Plus,
  RefreshCw,
  MapPin,
  Pencil,
  Trash2,
  X,
  BarChart3,
  CalendarClock,
  TrendingUp,
  Clock,
  ArrowRight,
  Activity,
  Target,
  Building2,
  Sparkles
} from "lucide-react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/jobs";

const STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

const INITIAL_FORM = {
  company: "",
  role: "",
  location: "",
  salary: "",
  status: "Applied",
  appliedDate: new Date().toLocaleDateString("en-CA"),
  nextRoundDate: "",
  notes: ""
};

function toDateInput(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(value) {
  if (!value) return "Not scheduled";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not scheduled";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function getRelativeDate(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  date.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);

  const days = Math.round((date - now) / 86400000);

  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days > 1) return `In ${days} days`;
  if (days === -1) return "Yesterday";

  return `${Math.abs(days)} days ago`;
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Fetch MongoDB applications
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      const records = response.data?.data;

      if (!Array.isArray(records)) {
        throw new Error("Unexpected response from the server.");
      }

      setJobs(records);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Keyboard shortcut for closing the modal
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && showModal && !saving) {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal, saving]);

  const showMessage = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  };

  const navigate = (page) => {
    setActivePage(page);
    setSearch("");
    setStatusFilter("All");
    setError("");
  };

  // Calculate statistics from actual MongoDB records
  const stats = useMemo(() => {
    const total = jobs.length;

    const applied = jobs.filter(
      (job) => job.status === "Applied"
    ).length;

    const interviews = jobs.filter(
      (job) => job.status === "Interview"
    ).length;

    const selected = jobs.filter(
      (job) => job.status === "Selected"
    ).length;

    const rejected = jobs.filter(
      (job) => job.status === "Rejected"
    ).length;

    const selectionRate = total
      ? Math.round((selected / total) * 100)
      : 0;

    const interviewRate = total
      ? Math.round((interviews / total) * 100)
      : 0;

    return {
      total,
      applied,
      interviews,
      selected,
      rejected,
      selectionRate,
      interviewRate
    };
  }, [jobs]);

  // Upcoming interviews with a future nextRoundDate
  const upcomingJobs = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return jobs
      .filter((job) => {
        if (!job.nextRoundDate) return false;

        if (job.status !== "Interview") return false;

        const date = new Date(job.nextRoundDate);
        if (Number.isNaN(date.getTime())) return false;

        date.setHours(0, 0, 0, 0);

        return date >= today;
      })
      .sort(
        (a, b) =>
          new Date(a.nextRoundDate) -
          new Date(b.nextRoundDate)
      );
  }, [jobs]);

  // Latest job-search activity using createdAt
  const recentActivity = useMemo(() => {
    return [...jobs]
      .sort((a, b) => {
        const dateA = new Date(
          a.createdAt || a.appliedDate || 0
        ).getTime();

        const dateB = new Date(
          b.createdAt || b.appliedDate || 0
        ).getTime();

        return dateB - dateA;
      })
      .slice(0, 5);
  }, [jobs]);

  // Application progress data
  const progressItems = [
    {
      label: "Applied",
      value: stats.applied,
      color: "applied"
    },
    {
      label: "Interview",
      value: stats.interviews,
      color: "interview"
    },
    {
      label: "Selected",
      value: stats.selected,
      color: "selected"
    },
    {
      label: "Rejected",
      value: stats.rejected,
      color: "rejected"
    }
  ];

  // Add application
  const openAddModal = () => {
    setEditingJob(null);
    setFormData({
      ...INITIAL_FORM,
      appliedDate: new Date().toLocaleDateString("en-CA")
    });
    setError("");
    setShowModal(true);
  };

  // Edit application
  const openEditModal = (job) => {
    setEditingJob(job);

    setFormData({
      company: job.company || "",
      role: job.role || "",
      location: job.location || "",
      salary: job.salary ?? "",
      status: job.status || "Applied",
      appliedDate: toDateInput(job.appliedDate),
      nextRoundDate: toDateInput(job.nextRoundDate),
      notes: job.notes || ""
    });

    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingJob(null);
    setFormData(INITIAL_FORM);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Save new or edited application
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.company.trim() ||
      !formData.role.trim()
    ) {
      setError("Company and job role are required.");
      return;
    }

    const salary =
      formData.salary === ""
        ? 0
        : Number(formData.salary);

    if (!Number.isFinite(salary) || salary < 0) {
      setError("Enter a valid salary.");
      return;
    }

    const payload = {
      company: formData.company.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      salary,
      status: formData.status,
      appliedDate: formData.appliedDate,
      nextRoundDate: formData.nextRoundDate || null,
      notes: formData.notes.trim()
    };

    try {
      setSaving(true);
      setError("");

      if (editingJob) {
        await axios.put(
          `${API_URL}/${editingJob._id}`,
          payload
        );

        showMessage("Application updated successfully!");
      } else {
        await axios.post(API_URL, payload);

        showMessage("Application added successfully!");
      }

      setShowModal(false);
      setEditingJob(null);
      setFormData(INITIAL_FORM);

      await fetchJobs();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save application. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete application
  const handleDelete = async (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${job.company}?`
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/${job._id}`);

      setJobs((previous) =>
        previous.filter((item) => item._id !== job._id)
      );

      showMessage("Application deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete application."
      );
    }
  };

  // Search and filter
  const filteredJobs = jobs.filter((job) => {
    const text = [
      job.company,
      job.role,
      job.location
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = text.includes(
      search.toLowerCase()
    );

    const matchesStatus =
      statusFilter === "All" ||
      job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pageInfo = {
    dashboard: {
      title: "Dashboard",
      subtitle: "Your complete job search overview."
    },
    statistics: {
      title: "Statistics",
      subtitle: "Understand your job search performance."
    },
    applications: {
      title: "Applications",
      subtitle: "Manage and organize your job applications."
    },
    upcoming: {
      title: "Upcoming Rounds",
      subtitle: "Stay prepared for your upcoming interviews."
    }
  };

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={24} />
          </div>
          <h2>JobTrack</h2>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">WORKSPACE</p>

          <button
            className={`nav-item ${
              activePage === "dashboard" ? "active" : ""
            }`}
            onClick={() => navigate("dashboard")}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-item ${
              activePage === "statistics" ? "active" : ""
            }`}
            onClick={() => navigate("statistics")}
          >
            <BarChart3 size={19} />
            <span>Statistics</span>
          </button>

          <button
            className={`nav-item ${
              activePage === "applications" ? "active" : ""
            }`}
            onClick={() => navigate("applications")}
          >
            <BriefcaseBusiness size={19} />
            <span>Applications</span>
          </button>

          <button
            className={`nav-item ${
              activePage === "upcoming" ? "active" : ""
            }`}
            onClick={() => navigate("upcoming")}
          >
            <CalendarDays size={19} />
            <span>Upcoming Rounds</span>

            {upcomingJobs.length > 0 && (
              <span className="nav-count">
                {upcomingJobs.length}
              </span>
            )}
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">J</div>
          <div>
            <strong>My Workspace</strong>
            <p>Job Search Tracker</p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* PAGE HEADER */}
        <header className="topbar">
          <div>
            <h1>{pageInfo[activePage].title}</h1>
            <p>{pageInfo[activePage].subtitle}</p>
          </div>

          <div className="topbar-actions">
            <button
              className="refresh-btn header-refresh"
              onClick={fetchJobs}
              disabled={loading}
              title="Refresh data"
            >
              <RefreshCw
                size={17}
                className={loading ? "spinning" : ""}
              />
            </button>

            <button
              className="primary-btn"
              onClick={openAddModal}
            >
              <Plus size={18} />
              Add Application
            </button>
          </div>
        </header>

        {/* ALERTS */}
        {notice && (
          <div className="success-notice">
            <CheckCircle2 size={18} />
            {notice}
          </div>
        )}

        {error && !showModal && (
          <div className="global-error">
            <span>{error}</span>
            <button onClick={() => setError("")}>
              <X size={16} />
            </button>
          </div>
        )}

        {/* DASHBOARD PAGE */}
        {activePage === "dashboard" && (
          <>
            {/* WELCOME HERO */}
            <section className="welcome-section">
              <div className="welcome-content">
                <div className="welcome-label">
                  <Sparkles size={15} />
                  YOUR CAREER JOURNEY
                </div>

                <h2>Welcome back! 👋</h2>

                <p>
                  Every application brings you one step closer
                  to your next opportunity. Keep going!
                </p>

                <button
                  className="welcome-button"
                  onClick={openAddModal}
                >
                  Track a new application
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="welcome-decoration">
                <div className="decoration-circle circle-one" />
                <div className="decoration-circle circle-two" />
                <div className="decoration-icon">
                  <TrendingUp size={58} />
                </div>
              </div>
            </section>

            {/* STATISTICS CARDS */}
            <section className="dashboard-section">
              <div className="section-title">
                <div>
                  <h2>Overview</h2>
                  <p>Your job search at a glance.</p>
                </div>

                <button
                  className="text-link"
                  onClick={() => navigate("statistics")}
                >
                  View statistics
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon purple">
                      <BriefcaseBusiness size={21} />
                    </div>
                    <span className="stat-tag">All time</span>
                  </div>
                  <p>Total Applications</p>
                  <h3>{stats.total}</h3>
                  <span className="stat-description">
                    Applications tracked
                  </span>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon orange">
                      <CalendarDays size={21} />
                    </div>
                    <span className="stat-tag">Active</span>
                  </div>
                  <p>Interviews</p>
                  <h3>{stats.interviews}</h3>
                  <span className="stat-description">
                    Interview-stage applications
                  </span>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon green">
                      <CheckCircle2 size={21} />
                    </div>
                    <span className="stat-tag">Success</span>
                  </div>
                  <p>Selected</p>
                  <h3>{stats.selected}</h3>
                  <span className="stat-description">
                    Successful applications
                  </span>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon red">
                      <XCircle size={21} />
                    </div>
                    <span className="stat-tag">Closed</span>
                  </div>
                  <p>Rejected</p>
                  <h3>{stats.rejected}</h3>
                  <span className="stat-description">
                    Applications closed
                  </span>
                </div>
              </div>
            </section>

            {/* CHARTS AND PROGRESS */}
            <section className="dashboard-grid">

              <div className="content-card progress-card">
                <div className="card-heading">
                  <div>
                    <h3>Application Progress</h3>
                    <p>Distribution of your applications.</p>
                  </div>
                  <div className="heading-icon">
                    <Activity size={19} />
                  </div>
                </div>

                {loading ? (
                  <div className="chart-empty">Loading progress...</div>
                ) : stats.total === 0 ? (
                  <div className="chart-empty">
                    <Target size={34} />
                    <strong>No data to display yet</strong>
                    <span>Add your first application to see progress.</span>
                  </div>
                ) : (
                  <div className="progress-list">
                    {progressItems.map((item) => {
                      const percentage = Math.round(
                        (item.value / stats.total) * 100
                      );

                      return (
                        <div
                          className="progress-item"
                          key={item.label}
                        >
                          <div className="progress-label">
                            <span>
                              <i className={`legend-dot ${item.color}`} />
                              {item.label}
                            </span>
                            <strong>
                              {item.value}
                              <small> ({percentage}%)</small>
                            </strong>
                          </div>

                          <div className="progress-track">
                            <div
                              className={`progress-fill ${item.color}`}
                              style={{
                                width: `${percentage}%`
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="progress-footer">
                  <span>Total tracked applications</span>
                  <strong>{stats.total}</strong>
                </div>
              </div>

              {/* SUCCESS RATE */}
              <div className="content-card success-card">
                <div className="card-heading">
                  <div>
                    <h3>Selection Rate</h3>
                    <p>Your application success overview.</p>
                  </div>
                  <div className="heading-icon green-heading">
                    <TrendingUp size={19} />
                  </div>
                </div>

                <div className="success-circle-wrapper">
                  <div
                    className="success-circle"
                    style={{
                      "--progress": `${stats.selectionRate * 3.6}deg`
                    }}
                  >
                    <div className="success-circle-inner">
                      <strong>{stats.selectionRate}%</strong>
                      <span>Selection rate</span>
                    </div>
                  </div>
                </div>

                <div className="success-details">
                  <div>
                    <span>Selected</span>
                    <strong>{stats.selected}</strong>
                  </div>

                  <div>
                    <span>Interviews</span>
                    <strong>{stats.interviews}</strong>
                  </div>

                  <div>
                    <span>Interview rate</span>
                    <strong>{stats.interviewRate}%</strong>
                  </div>
                </div>

                <p className="success-note">
                  <Sparkles size={14} />
                  Every opportunity is progress!
                </p>
              </div>
            </section>

            {/* LOWER DASHBOARD */}
            <section className="dashboard-grid lower-grid">

              {/* UPCOMING INTERVIEWS */}
              <div className="content-card">
                <div className="card-heading">
                  <div>
                    <h3>Upcoming Interviews</h3>
                    <p>Stay ready for your next round.</p>
                  </div>

                  <button
                    className="small-icon-button"
                    onClick={() => navigate("upcoming")}
                    title="View all upcoming rounds"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>

                {loading ? (
                  <div className="chart-empty">Loading interviews...</div>
                ) : upcomingJobs.length === 0 ? (
                  <div className="compact-empty">
                    <div className="empty-small-icon">
                      <CalendarClock size={24} />
                    </div>
                    <strong>No upcoming interviews</strong>
                    <p>
                      Add a next round date to an Interview-stage
                      application to see it here.
                    </p>
                    <button
                      className="text-link"
                      onClick={() => navigate("applications")}
                    >
                      Manage applications
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="interview-list">
                    {upcomingJobs.slice(0, 4).map((job) => (
                      <div
                        className="interview-item"
                        key={job._id}
                      >
                        <div className="company-avatar">
                          {getInitials(job.company)}
                        </div>

                        <div className="interview-info">
                          <strong>{job.company}</strong>
                          <span>{job.role}</span>
                          <small>
                            <MapPin size={12} />
                            {job.location || "Location not specified"}
                          </small>
                        </div>

                        <div className="interview-date">
                          <strong>
                            {formatDate(job.nextRoundDate)}
                          </strong>
                          <span>
                            {getRelativeDate(job.nextRoundDate)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* JOB SEARCH ACTIVITY */}
              <div className="content-card">
                <div className="card-heading">
                  <div>
                    <h3>Job Search Activity</h3>
                    <p>Your latest tracked opportunities.</p>
                  </div>

                  <div className="heading-icon">
                    <Clock size={19} />
                  </div>
                </div>

                {loading ? (
                  <div className="chart-empty">Loading activity...</div>
                ) : recentActivity.length === 0 ? (
                  <div className="compact-empty">
                    <div className="empty-small-icon">
                      <Building2 size={24} />
                    </div>
                    <strong>Your journey starts here</strong>
                    <p>
                      Your tracked job applications will appear
                      in this activity timeline.
                    </p>
                    <button
                      className="text-link"
                      onClick={openAddModal}
                    >
                      Add first application
                      <Plus size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="activity-list">
                    {recentActivity.map((job, index) => (
                      <div
                        className="activity-item"
                        key={job._id}
                      >
                        <div className="activity-timeline">
                          <div className="activity-dot" />
                          {index !== recentActivity.length - 1 && (
                            <div className="activity-line" />
                          )}
                        </div>

                        <div className="activity-content">
                          <div className="activity-title">
                            <strong>{job.company}</strong>
                            <span
                              className={`status ${
                                (job.status || "Applied").toLowerCase()
                              }`}
                            >
                              {job.status || "Applied"}
                            </span>
                          </div>

                          <p>{job.role}</p>

                          <small>
                            <Clock size={11} />
                            {formatDate(
                              job.createdAt || job.appliedDate
                            )}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* QUICK ACTIONS */}
            <section className="quick-actions-section">
              <div className="section-title">
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your job search in fewer clicks.</p>
                </div>
              </div>

              <div className="quick-actions-grid">
                <button
                  className="quick-action-card"
                  onClick={openAddModal}
                >
                  <div className="quick-action-icon purple">
                    <Plus size={22} />
                  </div>
                  <div>
                    <strong>Add Application</strong>
                    <span>Track a new job opportunity</span>
                  </div>
                  <ArrowRight size={17} className="quick-arrow" />
                </button>

                <button
                  className="quick-action-card"
                  onClick={() => navigate("applications")}
                >
                  <div className="quick-action-icon blue">
                    <BriefcaseBusiness size={22} />
                  </div>
                  <div>
                    <strong>Manage Applications</strong>
                    <span>View, edit and organize jobs</span>
                  </div>
                  <ArrowRight size={17} className="quick-arrow" />
                </button>

                <button
                  className="quick-action-card"
                  onClick={() => navigate("upcoming")}
                >
                  <div className="quick-action-icon orange">
                    <CalendarClock size={22} />
                  </div>
                  <div>
                    <strong>Upcoming Rounds</strong>
                    <span>Prepare for your interviews</span>
                  </div>
                  <ArrowRight size={17} className="quick-arrow" />
                </button>
              </div>
            </section>
          </>
        )}

        {/* STATISTICS PAGE */}
        {activePage === "statistics" && (
          <>
            <section className="stats-grid">
              {[
                {
                  label: "Total Applications",
                  value: stats.total,
                  icon: BriefcaseBusiness,
                  color: "purple"
                },
                {
                  label: "Interviews",
                  value: stats.interviews,
                  icon: CalendarDays,
                  color: "orange"
                },
                {
                  label: "Selected",
                  value: stats.selected,
                  icon: CheckCircle2,
                  color: "green"
                },
                {
                  label: "Rejected",
                  value: stats.rejected,
                  icon: XCircle,
                  color: "red"
                }
              ].map((stat) => {
                const Icon = stat.icon;

                return (
                  <div className="stat-card" key={stat.label}>
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={21} />
                    </div>
                    <p>{stat.label}</p>
                    <h3>{stat.value}</h3>
                  </div>
                );
              })}
            </section>

            <section className="dashboard-grid">
              <div className="content-card">
                <div className="card-heading">
                  <div>
                    <h3>Application Distribution</h3>
                    <p>Current status breakdown.</p>
                  </div>
                </div>

                {progressItems.map((item) => {
                  const percentage = stats.total
                    ? Math.round((item.value / stats.total) * 100)
                    : 0;

                  return (
                    <div className="progress-item" key={item.label}>
                      <div className="progress-label">
                        <span>
                          <i className={`legend-dot ${item.color}`} />
                          {item.label}
                        </span>
                        <strong>{item.value} ({percentage}%)</strong>
                      </div>

                      <div className="progress-track">
                        <div
                          className={`progress-fill ${item.color}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="content-card success-card">
                <div className="card-heading">
                  <div>
                    <h3>Selection Rate</h3>
                    <p>Selected applications out of total.</p>
                  </div>
                </div>

                <div className="success-circle-wrapper">
                  <div
                    className="success-circle"
                    style={{
                      "--progress": `${stats.selectionRate * 3.6}deg`
                    }}
                  >
                    <div className="success-circle-inner">
                      <strong>{stats.selectionRate}%</strong>
                      <span>Selection rate</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="content-card statistics-details">
              <h3>Detailed Overview</h3>

              <div className="detail-grid">
                <div>
                  <span>Applications submitted</span>
                  <strong>{stats.total}</strong>
                </div>
                <div>
                  <span>Interview-stage applications</span>
                  <strong>{stats.interviews}</strong>
                </div>
                <div>
                  <span>Upcoming interview rounds</span>
                  <strong>{upcomingJobs.length}</strong>
                </div>
                <div>
                  <span>Selection rate</span>
                  <strong>{stats.selectionRate}%</strong>
                </div>
              </div>
            </section>
          </>
        )}

        {/* APPLICATIONS PAGE */}
        {activePage === "applications" && (
          <section className="content-card jobs-section">
            <div className="section-heading">
              <div>
                <h2>All Applications</h2>
                <p>
                  {jobs.length} applications in your workspace.
                </p>
              </div>

              <button
                className="refresh-btn"
                onClick={fetchJobs}
                disabled={loading}
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search company or role..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All statuses</option>
                {STATUSES.map((status) => (
                  <option value={status} key={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="chart-empty">Loading applications...</div>
            ) : filteredJobs.length === 0 ? (
              <div className="compact-empty">
                <BriefcaseBusiness size={32} />
                <strong>
                  {jobs.length === 0
                    ? "No applications yet"
                    : "No matching applications"}
                </strong>
                <p>
                  {jobs.length === 0
                    ? "Add your first job application to get started."
                    : "Try changing your search or filter."}
                </p>
                {jobs.length === 0 && (
                  <button
                    className="primary-btn"
                    onClick={openAddModal}
                  >
                    <Plus size={17} />
                    Add Application
                  </button>
                )}
              </div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Role</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Applied Date</th>
                      <th>Next Round</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredJobs.map((job) => (
                      <tr key={job._id}>
                        <td className="company-name">
                          {job.company}
                        </td>
                        <td>{job.role}</td>
                        <td>
                          <span className="location-cell">
                            <MapPin size={13} />
                            {job.location || "-"}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`status ${
                              (job.status || "Applied").toLowerCase()
                            }`}
                          >
                            {job.status || "Applied"}
                          </span>
                        </td>
                        <td>{formatDate(job.appliedDate)}</td>
                        <td>{formatDate(job.nextRoundDate)}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="icon-btn edit-btn"
                              onClick={() => openEditModal(job)}
                              title="Edit application"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              className="icon-btn delete-btn"
                              onClick={() => handleDelete(job)}
                              title="Delete application"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* UPCOMING ROUNDS PAGE */}
        {activePage === "upcoming" && (
          <section className="content-card jobs-section">
            <div className="section-heading">
              <div>
                <h2>Upcoming Interviews</h2>
                <p>
                  {upcomingJobs.length} upcoming interview rounds.
                </p>
              </div>

              <button
                className="refresh-btn"
                onClick={fetchJobs}
                disabled={loading}
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            {loading ? (
              <div className="chart-empty">Loading interviews...</div>
            ) : upcomingJobs.length === 0 ? (
              <div className="compact-empty">
                <CalendarDays size={35} />
                <strong>No upcoming interviews</strong>
                <p>
                  Applications with Interview status and a future
                  next round date will appear here.
                </p>
                <button
                  className="primary-btn"
                  onClick={() => navigate("applications")}
                >
                  View Applications
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div className="full-interview-list">
                {upcomingJobs.map((job) => (
                  <div className="full-interview-card" key={job._id}>
                    <div className="company-avatar large-avatar">
                      {getInitials(job.company)}
                    </div>

                    <div className="full-interview-info">
                      <h3>{job.company}</h3>
                      <p>{job.role}</p>
                      <span>
                        <MapPin size={13} />
                        {job.location || "Location not specified"}
                      </span>
                    </div>

                    <div className="full-interview-date">
                      <span>
                        <CalendarDays size={15} />
                        {formatDate(job.nextRoundDate)}
                      </span>
                      <strong>{getRelativeDate(job.nextRoundDate)}</strong>
                    </div>

                    <button
                      className="icon-btn edit-btn"
                      title="Edit application"
                      onClick={() => openEditModal(job)}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <footer className="app-footer">
          <span>JobTrack</span>
          <span>Stay organized. Stay focused. Get hired.</span>
        </footer>
      </main>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal-header">
              <div>
                <div className="modal-kicker">
                  <BriefcaseBusiness size={15} />
                  JOBTRACK
                </div>

                <h2 id="modal-title">
                  {editingJob
                    ? "Edit Application"
                    : "Add New Application"}
                </h2>

                <p>
                  {editingJob
                    ? "Update your application details."
                    : "Keep your job search organized in one place."}
                </p>
              </div>

              <button
                className="modal-close"
                onClick={closeModal}
                disabled={saving}
                type="button"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {error && (
                  <div className="form-error">{error}</div>
                )}

                <div className="form-grid">
                  <div className="form-group">
                    <label>Company Name *</label>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Google"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Job Role *</label>
                    <input
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      placeholder="e.g. Software Developer"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Location</label>
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Bangalore"
                    />
                  </div>

                  <div className="form-group">
                    <label>Salary / Package (₹)</label>
                    <input
                      type="number"
                      name="salary"
                      min="0"
                      value={formData.salary}
                      onChange={handleChange}
                      placeholder="e.g. 30000"
                    />
                  </div>

                  <div className="form-group">
                    <label>Application Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      required
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Applied Date *</label>
                    <input
                      type="date"
                      name="appliedDate"
                      value={formData.appliedDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Next Round Date</label>
                    <input
                      type="date"
                      name="nextRoundDate"
                      value={formData.nextRoundDate}
                      onChange={handleChange}
                    />
                    <small>
                      Add a date when your next interview is scheduled.
                    </small>
                  </div>

                  <div className="form-group full-width">
                    <label>Notes</label>
                    <textarea
                      name="notes"
                      rows="3"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Interview details, reminders or other notes..."
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingJob
                      ? "Save Changes"
                      : "Save Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
