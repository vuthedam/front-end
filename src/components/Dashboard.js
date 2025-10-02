import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";   // ✅ import đúng cách
import "../assets/css/dashboard.css";

function Dashboard() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      const decoded = jwtDecode(token); // ✅ dùng bình thường
      setUsername(decoded.username || decoded.email);
    } catch (error) {
      console.error("Invalid token", error);
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2 className="logo">MyApp</h2>
        <nav>
          <a href="/dashboard" className="active">🏠 Dashboard</a>
          <a href="#">📊 Reports</a>
          <a href="#">⚙️ Settings</a>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <h1>Welcome back, <span>{username}</span> 👋</h1>
        </header>

       

        <section className="welcome-box">
          <h2>🎉 Hello {username}!</h2>
          <p>This is your personalized dashboard. Explore your stats, manage your profile, and much more.</p>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
