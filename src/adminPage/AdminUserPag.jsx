import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const AdminUserPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [selectedUser, setSelectedUser] = useState(null);

  // ✅ Load users from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // ✅ Delete User
  const handleDelete = (email) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updatedUsers = users.filter((u) => u.email !== email);
      setUsers(updatedUsers);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }
  };

  // ✅ Search, Filter, Sort
  const filteredUsers = useMemo(() => {
    const searchText = search.toLowerCase();
    return users
      .filter((u) => {
        const matchesRole = filterRole === "all" || u.role === filterRole;
        const matchesSearch =
          u.username.toLowerCase().includes(searchText) ||
          u.email.toLowerCase().includes(searchText);
        return matchesRole && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.username.localeCompare(b.username);
        if (sortBy === "date")
          return new Date(b.registeredAt) - new Date(a.registeredAt);
        return 0;
      });
  }, [users, search, filterRole, sortBy]);

  // ✅ Count Summary
  const totalUsers = users.length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;
  const totalRegularUsers = users.filter((u) => u.role === "user").length;

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 text-gray-900 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Header */}
      <motion.header className="flex justify-between items-center px-8 py-4 bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-20 border-b border-green-200">
        <h1 className="text-2xl font-extrabold text-green-800">
          👩‍💼 Admin Dashboard — Registered Users
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/admin")}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-5 py-2 rounded-lg shadow-md transition"
          >
            ⬅ Back
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow-md transition"
          >
            Logout
          </button>
        </div>
      </motion.header>

      {/* Filters */}
      <section className="px-8 py-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="🔍 Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-green-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 w-64 transition"
          />

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-400 transition"
          >
            <option value="all">All Roles</option>
            <option value="user">Users</option>
            <option value="admin">Admins</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-400 transition"
          >
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
      </section>

      {/* ✅ Summary Cards */}
      <motion.section
        className="px-8 pb-6 grid grid-cols-1 sm:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/90 backdrop-blur-lg border-l-8 border-green-500 rounded-2xl shadow-md p-6 flex flex-col items-center justify-center"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-1">
            Total Users
          </h3>
          <p className="text-3xl font-bold text-green-700">{totalUsers}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/90 backdrop-blur-lg border-l-8 border-red-500 rounded-2xl shadow-md p-6 flex flex-col items-center justify-center"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-1">
            Total Admins
          </h3>
          <p className="text-3xl font-bold text-red-600">{totalAdmins}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/90 backdrop-blur-lg border-l-8 border-green-600 rounded-2xl shadow-md p-6 flex flex-col items-center justify-center"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-1">
            Total Regular Users
          </h3>
          <p className="text-3xl font-bold text-green-700">
            {totalRegularUsers}
          </p>
        </motion.div>
      </motion.section>

      {/* Users Table */}
      <div className="overflow-x-auto px-8 pb-16">
        <table className="min-w-full bg-white/80 border border-green-200 shadow-lg rounded-2xl overflow-hidden">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">Username</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Password</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-left">Registered</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((u, i) => (
                <tr
                  key={u.email}
                  className={`${
                    i % 2 === 0 ? "bg-white" : "bg-green-50"
                  } border-b border-green-100`}
                >
                  <td className="py-3 px-4 font-medium">{i + 1}</td>
                  <td className="py-3 px-4">{u.username}</td>
                  <td className="py-3 px-4 text-gray-700">{u.email}</td>
                  <td className="py-3 px-4 text-gray-700">{u.password}</td>
                  <td
                    className={`py-3 px-4 font-semibold ${
                      u.role === "admin" ? "text-red-600" : "text-green-700"
                    }`}
                  >
                    {u.role.toUpperCase()}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">
                    {u.registeredAt}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedUser(u)}
                      className="text-blue-600 hover:text-blue-800 font-medium mr-4"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(u.email)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center text-gray-500 py-6 italic"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full relative border-l-8 border-green-600"
            >
              <h2 className="text-2xl font-bold text-green-700 mb-4">
                👤 User Details
              </h2>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>Name:</strong> {selectedUser.username}
                </p>
                <p>
                  <strong>Email:</strong> {selectedUser.email}
                </p>
                <p>
                  <strong>Password:</strong> {selectedUser.password}
                </p>
                <p>
                  <strong>Role:</strong> {selectedUser.role}
                </p>
                <p>
                  <strong>Registered:</strong> {selectedUser.registeredAt}
                </p>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="mt-6 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminUserPage;
