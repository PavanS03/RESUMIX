import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  FileSpreadsheet,
  BarChart3,
  FolderOpen,
  MessageSquare,
  Globe2,
  LogOut,
  UserCog,
  Brain,
  Trash2,
  Download,
  Search,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const COLORS = ["#16a34a", "#22c55e", "#86efac", "#34d399", "#15803d"];

const AdminHome = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [templateUsage, setTemplateUsage] = useState([]);
  const [resumeStats, setResumeStats] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const pieRef = useRef();
  const barRef = useRef();
  const usersRef = useRef();

  // Load user data dynamically
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    setUsers(storedUsers);
    generateTemplateUsage(storedUsers);
    generateMonthlyStats(storedUsers);
  }, []);

  // Calculate template usage for pie chart
  const generateTemplateUsage = (userList) => {
    const usageMap = {};
    userList.forEach((u) => {
      const template = u.template || "Unknown";
      usageMap[template] = (usageMap[template] || 0) + 1;
    });
    const data = Object.entries(usageMap).map(([name, value]) => ({
      name,
      value,
    }));
    setTemplateUsage(data);
  };

  // Calculate monthly user registration stats for bar chart
  const generateMonthlyStats = (userList) => {
    const monthMap = {
      Jan: 0, Feb: 0, Mar: 0, Apr: 0, May: 0, Jun: 0,
      Jul: 0, Aug: 0, Sep: 0, Oct: 0, Nov: 0, Dec: 0,
    };

    userList.forEach((user) => {
      if (user.createdAt) {
        const date = new Date(user.createdAt);
        const monthName = date.toLocaleString("default", { month: "short" });
        if (monthMap[monthName] !== undefined) monthMap[monthName] += 1;
      }
    });

    const data = Object.keys(monthMap).map((m) => ({
      month: m,
      registrations: monthMap[m],
    }));
    setResumeStats(data);
  };

  const handleLogout = () => navigate("/login");

  // Reset all users
  const resetUsers = () => {
    localStorage.removeItem("registeredUsers");
    setUsers([]);
    setTemplateUsage([]);
    setResumeStats([]);
    alert("✅ All registered users have been reset successfully!");
  };

  // Download any section as PDF
  const downloadSectionAsPDF = async (ref, title = "report") => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
    pdf.save(`${title}.pdf`);
  };

  // Filtered users
  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white/90 backdrop-blur-md shadow-xl flex flex-col border-r border-green-200">
        <div className="p-6 text-2xl font-bold text-green-600 tracking-wide">
          RESUMIX Admin
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[ 
            { name: "Dashboard", icon: BarChart3, to: "/admin" },
            { name: "Users", icon: UserCog, to: "/admin/users" },
            { name: "Reports", icon: FileSpreadsheet, to: "/admin/reports" },
            { name: "Templates", icon: FolderOpen, to: "/admin/templates" },
            { name: "Feedback", icon: MessageSquare, to: "/admin/feedback" },
           
          ].map((item, idx) => (
            <Link
              key={idx}
              to={item.to}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100 transition text-gray-700"
            >
              <item.icon className="w-5 h-5 text-green-600" />
              {item.name}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 p-3 m-4 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-500">Welcome back, Admin 👋</p>
        </header>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {[
            { title: "Total Users", value: users.length, icon: Users },
            { title: "Templates Used", value: templateUsage.length, icon: FolderOpen },
            { title: "Active Months", value: resumeStats.filter(d => d.registrations > 0).length, icon: BarChart3 },
          ].map((card, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4 hover:shadow-2xl transition"
            >
              <card.icon className="w-10 h-10 text-green-600" />
              <div>
                <p className="text-gray-500">{card.title}</p>
                <h2 className="text-2xl font-bold text-gray-800">
                  {card.value}
                </h2>
              </div>
            </div>
          ))}
        </section>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* === PIE CHART: Template Usage === */}
          <div
            ref={pieRef}
            className="bg-white p-6 rounded-xl shadow-lg border border-green-100"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Template Usage</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => downloadSectionAsPDF(pieRef, "Template_Usage_Report")}
                  className="text-sm flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
                >
                  <Download size={16} /> PDF
                </button>
                <button
                  onClick={resetUsers}
                  className="text-sm flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                >
                  <Trash2 size={16} /> Reset
                </button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={templateUsage}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {templateUsage.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* === BAR CHART: Monthly User Registrations === */}
          <div
            ref={barRef}
            className="bg-white p-6 rounded-xl shadow-lg border border-green-100"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Monthly Registrations</h3>
              <button
                onClick={() => downloadSectionAsPDF(barRef, "User_Stats_Report")}
                className="text-sm flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
              >
                <Download size={16} /> PDF
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={resumeStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="registrations" fill="#16a34a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* === Registered Users Table === */}
        <motion.section
          ref={usersRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-6 rounded-xl shadow-lg border border-green-100"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Registered Users</h3>
            <div className="flex gap-2">
              <button
                onClick={() => downloadSectionAsPDF(usersRef, "Registered_Users_Report")}
                className="text-sm flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
              >
                <Download size={16} /> PDF
              </button>
              <button
                onClick={resetUsers}
                className="text-sm flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
              >
                <Trash2 size={16} /> Reset
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-green-100 text-gray-700">
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Phone</th>
                  <th className="p-3 text-left">Domain</th>
                  <th className="p-3 text-left">Template</th>
                  <th className="p-3 text-left">Registered On</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user, idx) => (
                    <tr key={idx} className="border-b hover:bg-green-50 transition">
                      <td className="p-3">{user.name}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">{user.phone}</td>
                      <td className="p-3">{user.domain || "—"}</td>
                      <td className="p-3">{user.template || "—"}</td>
                      <td className="p-3">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "—"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-gray-500 py-6">
                      No registered users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default AdminHome;
