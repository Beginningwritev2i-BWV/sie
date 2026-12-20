
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  Activity,
  MonitorSmartphone,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Clock3,
  CircleUserRound,
  ArrowUpRight,
  RefreshCw,
  CheckCircle2,
  Mail,
  Phone
} from "lucide-react";

import { supabase } from "../lib/supabase";

const navigation = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "contacts", label: "Contact Applications", icon: MessageSquare },
  { id: "activity", label: "Admin Activity", icon: Activity },
  { id: "devices", label: "Device History", icon: MonitorSmartphone }
];

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

export default function AdminPage() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [contacts, setContacts] = useState([]);
  const [activities, setActivities] = useState([]);
  const [devices, setDevices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const currentTab = navigation.find(
    (item) => item.id === activeTab
  );

  const loadDashboardData = async (showRefresh = false) => {
    if (showRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const [
        contactResult,
        activityResult,
        deviceResult
      ] = await Promise.all([
        supabase
          .from("contact_messages")
          .select("id, name, email, phone, subject, message, created_at, is_read")
          .order("created_at", { ascending: false }),

        supabase
          .from("admin_activity_logs")
          .select("*")
          .order("created_at", { ascending: false }),

        supabase
          .from("admin_device_sessions")
          .select("*")
          .order("login_at", { ascending: false })
      ]);

      if (contactResult.error) throw contactResult.error;
      if (activityResult.error) throw activityResult.error;
      if (deviceResult.error) throw deviceResult.error;

      setContacts(contactResult.data || []);
      setActivities(activityResult.data || []);
      setDevices(deviceResult.data || []);

    } catch (err) {
      console.error("Admin dashboard database error:", err);

      setError(
        err.message ||
        "Database data could not be loaded. Check Supabase authentication and RLS policies."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const markContactRead = async (contact) => {
    if (contact.is_read) return;

    const { error: updateError } = await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", contact.id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setContacts((previous) =>
      previous.map((item) =>
        item.id === contact.id
          ? { ...item, is_read: true }
          : item
      )
    );
  };

  const filteredContacts = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return contacts;

    return contacts.filter((item) =>
      [
        item.name,
        item.email,
        item.phone,
        item.subject,
        item.message
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(term)
        )
    );
  }, [contacts, search]);

  const filteredActivities = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return activities;

    return activities.filter((item) =>
      [
        item.admin_id,
        item.activity,
        item.description
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(term)
        )
    );
  }, [activities, search]);

  const filteredDevices = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return devices;

    return devices.filter((item) =>
      [
        item.admin_id,
        item.device_type,
        item.browser,
        item.session_status
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(term)
        )
    );
  }, [devices, search]);

  const unreadCount = contacts.filter(
    (item) => !item.is_read
  ).length;

  const handleLogout = async () => {
    await supabase.auth.signOut();

    sessionStorage.removeItem("sai_admin_logged_in");
    sessionStorage.removeItem("sai_admin_id");

    navigate("/admin-login", { replace: true });
  };

  const renderOverview = () => (
    <>
      <div className="ap-welcome">
        <div>
          <span className="ap-eyebrow">ADMINISTRATION</span>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome to SHIV AURA INFINITY administration portal.
            Monitor your website activities from one place.
          </p>
        </div>

        <div className="ap-welcome-icon">
          <ShieldCheck size={30} />
        </div>
      </div>

      <div className="ap-stats-grid">
        <div className="ap-stat-card">
          <div className="ap-stat-top">
            <span>Contact Applications</span>
            <MessageSquare />
          </div>
          <h2>{loading ? "..." : contacts.length}</h2>
          <p>{unreadCount} unread applications</p>
          <button onClick={() => setActiveTab("contacts")}>
            View Applications <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="ap-stat-card">
          <div className="ap-stat-top">
            <span>Admin Activity</span>
            <Activity />
          </div>
          <h2>{loading ? "..." : activities.length}</h2>
          <p>Recorded admin actions</p>
          <button onClick={() => setActiveTab("activity")}>
            View Activity <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="ap-stat-card">
          <div className="ap-stat-top">
            <span>Device History</span>
            <MonitorSmartphone />
          </div>
          <h2>{loading ? "..." : devices.length}</h2>
          <p>Recorded login sessions</p>
          <button onClick={() => setActiveTab("devices")}>
            View Devices <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      <div className="ap-section-card">
        <div className="ap-section-heading">
          <div>
            <h3>Administration Modules</h3>
            <p>Select a section to view its records.</p>
          </div>
        </div>

        <div className="ap-module-grid">
          {navigation.slice(1).map((item) => {
            const Icon = item.icon;

            return (
              <button
                className="ap-module"
                key={item.id}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="ap-module-icon">
                  <Icon size={22} />
                </span>

                <span>
                  <strong>{item.label}</strong>
                  <small>Open management section</small>
                </span>

                <ArrowUpRight size={17} />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const renderContacts = () => (
    <div className="ap-section-card">
      <div className="ap-section-heading">
        <div>
          <h3>Contact Applications</h3>
          <p>Website contact form submissions.</p>
        </div>

        <span className="ap-record-count">
          Total: {contacts.length}
        </span>
      </div>

      <div className="ap-table-wrap">
        <table className="ap-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="ap-empty-cell">
                  Loading contact applications...
                </td>
              </tr>
            ) : filteredContacts.length === 0 ? (
              <tr>
                <td colSpan="7" className="ap-empty-cell">
                  <MessageSquare size={25} />
                  <strong>No contact records found</strong>
                  <span>
                    New website contact submissions will appear here.
                  </span>
                </td>
              </tr>
            ) : (
              filteredContacts.map((item) => (
                <tr key={item.id}>
                  <td>{item.name || "—"}</td>
                  <td>{item.email || "—"}</td>
                  <td>{item.phone || "—"}</td>
                  <td>{item.subject || "—"}</td>
                  <td>{formatDate(item.created_at)}</td>
                  <td>{item.is_read ? "Read" : "Unread"}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => markContactRead(item)}
                      disabled={item.is_read}
                    >
                      {item.is_read ? "Viewed" : "Mark Read"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filteredContacts.length > 0 && (
        <div style={{ marginTop: 20 }}>
          {filteredContacts.map((item) => (
            <details key={`message-${item.id}`} style={{ marginBottom: 10 }}>
              <summary style={{ cursor: "pointer", fontSize: 12 }}>
                Message from {item.name} — {item.subject}
              </summary>
              <p style={{ fontSize: 12, lineHeight: 1.7 }}>
                {item.message}
              </p>
            </details>
          ))}
        </div>
      )}
    </div>
  );

  const renderActivity = () => (
    <div className="ap-section-card">
      <div className="ap-section-heading">
        <div>
          <h3>Admin Activity</h3>
          <p>Track actions performed by authorized administrators.</p>
        </div>

        <span className="ap-record-count">
          Total: {activities.length}
        </span>
      </div>

      <div className="ap-table-wrap">
        <table className="ap-table">
          <thead>
            <tr>
              <th>Admin ID</th>
              <th>Activity</th>
              <th>Description</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="ap-empty-cell">
                  Loading admin activity...
                </td>
              </tr>
            ) : filteredActivities.length === 0 ? (
              <tr>
                <td colSpan="4" className="ap-empty-cell">
                  <Activity size={25} />
                  <strong>No activity records found</strong>
                  <span>
                    Activity records will appear after secure
                    backend logging is configured.
                  </span>
                </td>
              </tr>
            ) : (
              filteredActivities.map((item) => (
                <tr key={item.id}>
                  <td>{item.admin_id || "—"}</td>
                  <td>{item.activity || "—"}</td>
                  <td>{item.description || "—"}</td>
                  <td>{formatDate(item.created_at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDevices = () => (
    <div className="ap-section-card">
      <div className="ap-section-heading">
        <div>
          <h3>Admin Device History</h3>
          <p>Review devices and browser sessions used by admins.</p>
        </div>

        <span className="ap-record-count">
          Total: {devices.length}
        </span>
      </div>

      <div className="ap-table-wrap">
        <table className="ap-table">
          <thead>
            <tr>
              <th>Admin ID</th>
              <th>Device</th>
              <th>Browser</th>
              <th>Login Time</th>
              <th>Last Activity</th>
              <th>Session</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="ap-empty-cell">
                  Loading device history...
                </td>
              </tr>
            ) : filteredDevices.length === 0 ? (
              <tr>
                <td colSpan="6" className="ap-empty-cell">
                  <MonitorSmartphone size={25} />
                  <strong>No device records found</strong>
                  <span>
                    Device sessions will appear after secure
                    backend session tracking is configured.
                  </span>
                </td>
              </tr>
            ) : (
              filteredDevices.map((item) => (
                <tr key={item.id}>
                  <td>{item.admin_id || "—"}</td>
                  <td>{item.device_type || "—"}</td>
                  <td>{item.browser || "—"}</td>
                  <td>{formatDate(item.login_at)}</td>
                  <td>{formatDate(item.last_activity_at)}</td>
                  <td>{item.session_status || "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "contacts":
        return renderContacts();
      case "activity":
        return renderActivity();
      case "devices":
        return renderDevices();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="admin-page">
      {sidebarOpen && (
        <button
          className="ap-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <aside className={`ap-sidebar ${sidebarOpen ? "ap-sidebar-open" : ""}`}>
        <div className="ap-brand">
          <img src="/images/logo.png" alt="SHIV AURA INFINITY" />

          <div>
            <strong>SHIVAURA</strong>
            <span>ADMIN PORTAL</span>
          </div>

          <button
            className="ap-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="ap-sidebar-label">MAIN MENU</div>

        <nav className="ap-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`ap-nav-item ${
                  activeTab === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                  setSearch("");
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="ap-sidebar-bottom">
          <div className="ap-secure-box">
            <ShieldCheck size={21} />
            <div>
              <strong>Secure Portal</strong>
              <small>Authorized access only</small>
            </div>
          </div>

          <button className="ap-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout / Exit</span>
          </button>
        </div>
      </aside>

      <main className="ap-main">
        <header className="ap-topbar">
          <div className="ap-topbar-left">
            <button
              className="ap-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <span className="ap-topbar-small">SHIV AURA INFINITY</span>
              <h2>{currentTab?.label}</h2>
            </div>
          </div>

          <div className="ap-topbar-right">
            <div className="ap-admin-profile">
              <span className="ap-profile-icon">
                <CircleUserRound size={21} />
              </span>
              <div>
                <strong>Administrator</strong>
                <small>Admin Portal</small>
              </div>
            </div>
          </div>
        </header>

        <div className="ap-content">
          <div className="ap-content-tools">
            <div className="ap-breadcrumb">
              <span>Admin</span>
              <span>/</span>
              <strong>{currentTab?.label}</strong>
            </div>

            <div className="ap-date">
              <Clock3 size={15} />
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              })}
            </div>
          </div>

          {activeTab !== "overview" && (
            <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search records..."
                style={{
                  minWidth: 0,
                  flex: 1,
                  padding: "10px 12px",
                  border: "1px solid #e6ebf0",
                  borderRadius: 8
                }}
              />

              <button
                type="button"
                onClick={() => loadDashboardData(true)}
                disabled={refreshing}
                aria-label="Refresh database records"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "9px 12px",
                  border: "1px solid #e6ebf0",
                  borderRadius: 8,
                  background: "#fff",
                  cursor: "pointer"
                }}
              >
                <RefreshCw size={15} />
                {refreshing ? "Refreshing" : "Refresh"}
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              style={{
                marginBottom: 18,
                padding: 13,
                border: "1px solid #efcaca",
                borderRadius: 8,
                background: "#fff4f4",
                color: "#a83232",
                fontSize: 12
              }}
            >
              Database error: {error}
            </div>
          )}

          {renderContent()}

          <footer className="ap-footer">
            © {new Date().getFullYear()} SHIVAURA INFINITY
            E-COMMERCE PVT LTD. All Rights Reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}
