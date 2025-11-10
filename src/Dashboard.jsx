import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { BarElement } from "chart.js";  // 
//  add this here
import io from "socket.io-client";
import axios from "axios";
import ActivityTracker from "./pages/ActivityTracker";
import Analytics from "./pages/Analytics";
import ActiveCompanies from "./pages/companies";
import Compliances from "./pages/Compliances";
import Contacts from "./pages/Contacts";
import Notifications from "./pages/Notifications";
import LeadPipeline from "./pages/LeadPipeline";
import Reminders from "./pages/Reminders";
import Reports from "./pages/Reports";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler, BarElement); // ✅ updated

const socket = io("http://localhost:3001");

const sidebarLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/activity", label: "Activity Tracker", component: ActivityTracker },
  { to: "/analytics", label: "Analytics", component: Analytics },
  { to: "/companies", label: "Companies", component: ActiveCompanies },
  { to: "/compliances", label: "Compliances", component: Compliances },
  { to: "/contacts", label: "Contacts", component: Contacts },
  { to: "/notifications", label: "Notifications", component: Notifications },
  { to: "/pipeline", label: "Lead Status Pipeline", component: LeadPipeline },
  { to: "/reminders", label: "Reminders", component: Reminders },
  { to: "/reports", label: "Reports", component: Reports },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [typedText, setTypedText] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [kpiData, setKpiData] = useState({
    admin: { onlineUsers: 0, offlineUsers: 0, marketingLeads: 0 },
    user: { onlineUsers: 0, offlineUsers: 0, marketingLeads: 0 },
    analytics: { performanceLabels: [], performanceScores: [] }
  });
  const navigate = useNavigate();

  const role = localStorage.getItem("adminRole") ? "admin" : "user";
  const username = localStorage.getItem("adminUsername") || localStorage.getItem("userUsername") || "User";
  const roleKey = role === "admin" ? "admins" : "users";

  const activeModule =
    sidebarLinks.find((item) => item.to.replace("/", "") === activeTab)
      ?.component || null;

  // Typing effect for welcome text
  useEffect(() => {
    const welcomeText = `Welcome back, ${username}!`;
    setTypedText('');
    let i = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + welcomeText[i]);
      i++;
      if (i >= welcomeText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, [username]);

  // Socket.io connection
  useEffect(() => {
    socket.on("connect", () => console.log("Connected to socket:", socket.id));
    socket.on("statusUpdate", (data) => setKpiData((prev) => ({ ...prev, ...data })));
    socket.on("performanceUpdate", fetchPerformanceData);
    socket.on("reminderUpdate", fetchReminders);
    socket.on("notificationUpdate", fetchNotifications);
    return () => {
      socket.off("statusUpdate");
      socket.off("performanceUpdate");
      socket.off("reminderUpdate");
      socket.off("notificationUpdate");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch analytics performance data from backend (optional)
  const fetchPerformanceData = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/analytics");
      const analyticsKpis = res.data;
      setKpiData(prev => ({
        ...prev,
        analytics: {
          ...prev.analytics,
          performanceScores: [
            analyticsKpis.industryAvg || 0,
            analyticsKpis.yourScore || 0,
            analyticsKpis.topPerformer || 0,
            analyticsKpis.peersAvg || 0
          ],
          uptime: analyticsKpis.uptime || "0 Days, 0 hours",
          firstSeen: analyticsKpis.firstSeen || "--",
          collectedTime: analyticsKpis.collectedTime || "--",
          memory: analyticsKpis.memory || "0GB",
          salesOnline: analyticsKpis.salesOnline || 0,
          salesOffline: analyticsKpis.salesOffline || 0,
          marketingLeads: analyticsKpis.marketingLeads || 0
        }
      }));
    } catch (error) {
      console.error("Error fetching performance KPIs:", error);
    }
  };

  // ✅ Load and sync Analytics performance chart (from localStorage)
  useEffect(() => {
    const loadAnalyticsPerformance = () => {
      const storedPerf = localStorage.getItem("analyticsPerformance");
      if (storedPerf) {
        try {
          const parsed = JSON.parse(storedPerf);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const names = parsed.map((d) => d.name);
            const scores = parsed.map((d) => d.score);
            setKpiData(prev => ({
              ...prev,
              analytics: {
                ...prev.analytics,
                performanceLabels: names,
                performanceScores: scores,
              },
            }));
          }
        } catch (err) {
          console.error("Error parsing analyticsPerformance:", err);
        }
      }
    };

    loadAnalyticsPerformance();

    const handleStorageChange = (e) => {
      if (e.key === "analyticsPerformance") loadAnalyticsPerformance();
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Fetch reminders
  const fetchReminders = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/reminders");
      setReminders(res.data || []);
    } catch (err) {
      console.error("Error fetching reminders:", err);
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/notifications");
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  // Fetch events + sales
  
  // 🟢 Fetch events, sales (only for user), reminders, notifications
/*useEffect(() => {
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/events");
      const data = Array.isArray(res.data) ? res.data : [];
      setKpiData((prev) => ({
        ...prev,
        eventsLabels: data.map((e) => e.date || ""),
        eventsData: data.map((e) => e.count || 0),
      }));
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const fetchSalesTrend = async () => {
    try {
      // ✅ Fetch only for "user" role
      const userRole = localStorage.getItem("userRole");
      const username = localStorage.getItem("userUsername");

      if (userRole === "user" && username) {
        const res = await axios.get(`http://localhost:3001/api/sales-trend?user=${username}`);
        const data = Array.isArray(res.data) ? res.data : [];

        setKpiData((prev) => ({
          ...prev,
          salesLabels: data.map((d) => d.month || ""),
          salesData: data.map((d) => d.sales || 0),
          analytics: {
            ...prev.analytics,
            salesOnline: 1, // user is online
            salesOffline: 0,
          },
        }));
      } else {
        // ✅ Skip for admin, set 0s
        setKpiData((prev) => ({
          ...prev,
          analytics: {
            ...prev.analytics,
            salesOnline: 0,
            salesOffline: 0,
          },
        }));
      }
    } catch (err) {
      console.error("Error fetching sales trend:", err);
    }
  };

  fetchEvents();
  fetchSalesTrend();
  fetchReminders();
  fetchNotifications();
}, []); // ✅ <-- Make sure this closing bracket and parenthesis are included
*/
useEffect(() => {
  const fetchEvents = async () => {
    try {
      // ✅ Fetch company events from backend
      const res = await axios.get("http://localhost:3001/api/companies-kpis");
      console.log("Fetched company events:", res.data);

      const data = Array.isArray(res.data) ? res.data : [];

      // ✅ Map company event fields (you can adjust if your DB field names differ)
      setKpiData((prev) => ({
        ...prev,
        eventsLabels:
          data.length > 0
            ? data.map((e) => e.company_name || e.name || "Unknown Company")
            : prev.eventsLabels,
        eventsData:
          data.length > 0
            ? data.map((e) => e.event_count || e.events || 1) // default = 1 if not available
            : prev.eventsData,
      }));
    } catch (error) {
      console.error("Error fetching company events:", error);
    }
  };


  const fetchSalesTrend = async () => {
    try {
      const userRole = localStorage.getItem("userRole");
      const username = localStorage.getItem("userUsername");

      if (userRole === "user" && username) {
        const res = await axios.get(`http://localhost:3001/api/sales-trend?user=${username}`);
        const data = Array.isArray(res.data) ? res.data : [];

        setKpiData((prev) => ({
          ...prev,
          salesLabels: data.map((d) => d.month || ""),
          salesData: data.map((d) => d.sales || 0),
          analytics: {
            ...prev.analytics,
            salesOnline: 1,
            salesOffline: 0,
          },
        }));
      } else {
        setKpiData((prev) => ({
          ...prev,
          analytics: {
            ...prev.analytics,
            salesOnline: 0,
            salesOffline: 0,
          },
        }));
      }
    } catch (err) {
      console.error("Error fetching sales trend:", err);
    }
  };

  fetchEvents();
  fetchSalesTrend();
  fetchReminders();
  fetchNotifications();
}, []);

  const handleLogout = async () => {
    try {
      const userId = localStorage.getItem("userId") || localStorage.getItem("adminId");
      const role = localStorage.getItem("userRole") || localStorage.getItem("adminRole");
      if (!userId || !role) { navigate("/login"); return; }
      await axios.post("http://localhost:3001/api/login-kpis/logout", { userId, role });
      // notify server socket if you want: socket.emit("userOffline", { userId, role });
      localStorage.clear();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: true }, tooltip: { enabled: true } },
    scales: {
      x: { grid: { color: '#444' }, ticks: { color: '#ccc' } },
      y: { grid: { color: '#444' }, ticks: { color: '#ccc' } },
    },
  };

  const eventsChartData = {
    labels: kpiData.eventsLabels || [],
    datasets: [
      {
        label: "Events",
        data: kpiData.eventsData || [],
        borderColor: "#22d3ee",
        backgroundColor: "rgba(34,211,238,0.2)",
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 10,
      },
    ],
  };

  const salesChartData = {
    labels: kpiData.salesLabels || [],
    datasets: [
      {
        label: "Sales Trend",
        data: kpiData.salesData || [],
        borderColor: "#a78bfa",
        backgroundColor: "rgba(167,139,250,0.2)",
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 10,
      },
    ],
  };

  const filteredReminders = reminders.filter(rem => rem.title?.toLowerCase().includes(search.toLowerCase()));
  const filteredNotifications = notifications.filter(n => n.title?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-[#013220] text-white font-sans">
      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-[#013220] shadow-xl p-6 flex flex-col sidebar-animate">
        <div className="flex flex-col items-center mb-8">
          <img src="/assets/logo1.png" alt="Logo" className="h-24 mb-2 drop-shadow-glow" />
          <div className="text-lg font-bold text-white mt-2">{username}</div>
          <div className="text-xs text-purple-300 font-semibold">{role === "admin" ? "Admin" : "User"}</div>
        </div>
        <nav className="flex-1 space-y-3 text-base font-medium">
          {[sidebarLinks[0], ...sidebarLinks.slice(1).sort((a,b)=>a.label.localeCompare(b.label))].map(item => {
            const isActive = (item.to.replace("/", "") === activeTab);
            return (
              <button
                key={item.to}
                onClick={() => { setActiveTab(item.to.replace("/", "")); if(item.to === "/dashboard") navigate("/dashboard"); }}
                className={`relative flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 font-semibold ${isActive ? "sidebar-active-glow" : ""}`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 w-full px-4 py-2 bg-red-600 rounded-lg hover:bg-red-500 transition"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-[#013220] p-8 overflow-y-auto">
        <div className="w-full max-w-3xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Search..."
            className="w-full p-3 rounded-lg bg-[#025c2a] text-sm text-white placeholder-white border border-[#025c2a] focus:outline-none focus:ring-2 focus:ring-green-700 transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <p className="mt-4 text-xl font-semibold">{typedText}</p>
        </div>

        {activeTab === "dashboard" ? (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[["onlineUsers", "Online Users"], ["offlineUsers", "Offline Users"], ["marketingLeads", "Marketing Leads"]].map(([key, label]) => (
                <div key={key} className="glass-card flex flex-col items-center justify-center p-6">
                  <span className="text-4xl font-extrabold">{kpiData[roleKey]?.[key] || 0}</span>
                  <span className="text-lg mt-2">{label}</span>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* ✅ Fixed Performance Benchmarking */}
              {/* 🟢 Performance Benchmarking (Bar Chart) */}
<div className="glass-card p-4">
  <p className="text-lg font-semibold mb-4">Performance Benchmarking</p>
  <Line
    data={{
      labels:
        kpiData.analytics?.performanceLabels?.length > 0
          ? kpiData.analytics.performanceLabels
          : ["Industry Avg.", "Your Score", "Top Performer", "Peers Avg."],
      datasets: [
        {
          type: "bar",
          label: "Score (%)",
          data:
            kpiData.analytics?.performanceScores?.length > 0
              ? kpiData.analytics.performanceScores
              : [75, 88, 95, 82],
          backgroundColor: [
            "rgba(255, 159, 64, 0.7)",
            "rgba(54, 162, 235, 0.7)",
            "rgba(75, 192, 192, 0.7)",
            "rgba(153, 102, 255, 0.7)",
          ],
          borderColor: [
            "rgba(255, 159, 64, 1)",
            "rgba(54, 162, 235, 1)",
            "rgba(75, 192, 192, 1)",
            "rgba(153, 102, 255, 1)",
          ],
          borderWidth: 2,
          borderRadius: 10,
        },
      ],
    }}
    options={{
      ...chartOptions,
      plugins: {
        ...chartOptions.plugins,
        legend: { display: false },
        title: {
          display: true,
          text: "Performance Comparison",
          color: "#fff",
          font: { size: 14 },
        },
      },
      scales: {
        x: {
          grid: { color: "rgba(255,255,255,0.1)" },
          ticks: { color: "#fff" },
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255,255,255,0.1)" },
          ticks: { color: "#fff" },
        },
      },
    }}
  />
</div>


              {/* Events */}
              <div className="glass-card p-4">
                <p className="text-lg font-semibold mb-2">Events</p>
                <Line data={eventsChartData} options={chartOptions} />
              </div>

              {/* Sales Analytics */}
             {/* 🟢 Sales Analytics (Live User Status) */}
<div className="glass-card p-4">
  <p className="text-lg font-semibold">Sales Analytics</p>

  <div className="grid grid-cols-3 gap-4 mt-2 mb-4">
    <div className="flex flex-col items-center justify-center p-2 bg-[#f0f0f0] text-black rounded-lg">
      <span className="text-2xl font-bold">
        {
          localStorage.getItem("userRole") === "user"
            ? 1 // ✅ show online = 1 when user logged in
            : (kpiData.analytics?.salesOnline || 0)
        }
      </span>
      <span className="text-sm mt-1">Online</span>
    </div>

    <div className="flex flex-col items-center justify-center p-2 bg-[#f0f0f0] text-black rounded-lg">
      <span className="text-2xl font-bold">
        {
          localStorage.getItem("userRole") === "user"
            ? 0 // ✅ show offline = 0 when user logged in
            : (kpiData.analytics?.salesOffline || 0)
        }
      </span>
      <span className="text-sm mt-1">Offline</span>
    </div>

    <div className="flex flex-col items-center justify-center p-2 bg-[#f0f0f0] text-black rounded-lg">
      <span className="text-2xl font-bold">{kpiData.analytics?.marketingLeads || 0}</span>
      <span className="text-sm mt-1">Marketing</span>
    </div>
  </div>

  <Line data={salesChartData} options={chartOptions} />
</div>


              {/* Device Stats */}
             {/* 🧠 Device Stats (Auto Updated) */}
<div className="glass-card p-4 space-y-2">
  <p className="text-lg font-semibold">Device Stats</p>

  {/* 🟢 Uptime */}
  <p>
    Uptime:{" "}
    <span className="font-bold text-green-600">
      {
        localStorage.getItem("userRole") === "user"
          ? "Active Now"
          : (kpiData.analytics?.uptime || "0 Days, 0 Hours")
      }
    </span>
  </p>

  {/* 🟢 First Seen */}
  <p>
    First Seen:{" "}
    <span className="font-bold">
      {kpiData.analytics?.firstSeen && kpiData.analytics.firstSeen !== "--"
        ? kpiData.analytics.firstSeen
        : new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
    </span>
  </p>

  {/* 🟢 Collected Time */}
  <p>
    Collected Time:{" "}
    <span className="font-bold">
      {kpiData.analytics?.collectedTime && kpiData.analytics.collectedTime !== "--"
        ? kpiData.analytics.collectedTime
        : new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
    </span>
  </p>

  {/* 🟢 Memory Usage */}
  <p>
    Memory Space:{" "}
    <span className="font-bold">
      {kpiData.analytics?.memory
        ? `${kpiData.analytics.memory}`
        : "1.5 GB Used / 4 GB Total"}
    </span>
  </p>
</div>

              {/* Reminders */}
              <div className="glass-card p-4">
                <p className="text-lg font-semibold mb-2">Reminders (Live)</p>
                <ul className="mt-4 text-base space-y-1">
                  {filteredReminders.length === 0 ? (
                    <li className="text-gray-400">No reminders found.</li>
                  ) : (
                    filteredReminders.map((rem, idx) => (
                      <li key={idx}>
                        <span className="font-bold">{rem.title}</span>
                        <span className="ml-2 text-xs">({rem.due_date ? new Date(rem.due_date).toLocaleDateString() : "--"})</span>
                      </li>
                    ))
                  )}
                </ul>
                <Link to="/reminders" className="hover:underline text-xs mt-2 block">View All</Link>
              </div>

              {/* Notifications */}
              <div className="glass-card p-4">
                <p className="text-lg font-semibold mb-2">Real-Time Notifications & Alerts</p>
                <ul className="text-base space-y-1">
                  {filteredNotifications.length === 0 ? (
                    <li className="text-gray-400">No notifications found.</li>
                  ) : (
                    filteredNotifications.slice(0, 6).map((n, i) => (
                      <li key={i}>
                        <span className="font-bold">{n.type}:</span> {n.title}
                        <span className="block text-xs">{n.timestamp}</span>
                      </li>
                    ))
                  )}
                </ul>
                <Link to="/notifications" className="hover:underline text-xs mt-2 block">View All</Link>
              </div>
            </div>
          </>
        ) : (
          <div className="mt-4">
            {activeModule ? React.createElement(activeModule) : <p>Module not found</p>}
          </div>
        )}
      </main>

      {/* Styles */}
      <style>{`
        .glass-card {
          background: #efedf1ff;
          color: #111;
          border-radius: 1.5rem;
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .kpi-card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1.5rem; }
        .animate-fade-in { animation: fadeIn 0.8s ease forwards; }
        @keyframes fadeIn { 0% { opacity:0; transform:translateY(10px); } 100% { opacity:1; transform:translateY(0); } }
        .sidebar-animate { animation: slideIn 0.5s ease forwards; }
        @keyframes slideIn { 0% { transform:translateX(-20px); opacity:0 } 100% { transform:translateX(0); opacity:1 } }
        .sidebar-active-glow { background: rgba(34, 211, 238, 0.15); }
        .drop-shadow-glow { filter: drop-shadow(0 0 8px #e879f9) drop-shadow(0 0 16px #ac8bfaff); }
      `}</style>
    </div>
  );
};

export default Dashboard;
