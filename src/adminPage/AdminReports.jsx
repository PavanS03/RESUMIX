import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const AdminReports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [unreadCount, setUnreadCount] = useState(0);

  // ✅ Load all reports from localStorage
  const loadReports = () => {
    const storedReports =
      JSON.parse(localStorage.getItem("contactReports")) || [];
    const orderedReports = storedReports.reverse();
    setReports(orderedReports);

    // Count unread (messages without reply)
    const unread = orderedReports.filter(
      (r) => !r.reply || r.reply.trim() === ""
    ).length;
    setUnreadCount(unread);
  };

  useEffect(() => {
    loadReports();
    const interval = setInterval(loadReports, 2000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Handle reply text change
  const handleReplyChange = (id, value) => {
    setReplyText({ ...replyText, [id]: value });
  };

  // ✅ Send reply to user
  const handleSendReply = (reportId) => {
    const updatedReports = reports.map((report) => {
      if (report.id === reportId) {
        return { ...report, reply: replyText[reportId] || report.reply };
      }
      return report;
    });

    localStorage.setItem(
      "contactReports",
      JSON.stringify([...updatedReports].reverse())
    );
    setReports(updatedReports);
    setReplyText({ ...replyText, [reportId]: "" });

    const unread = updatedReports.filter(
      (r) => !r.reply || r.reply.trim() === ""
    ).length;
    setUnreadCount(unread);

    alert("✅ Reply sent successfully!");
  };

  // ✅ Delete a report
  const handleDeleteReport = (reportId) => {
    if (window.confirm("🗑️ Are you sure you want to delete this message?")) {
      const updatedReports = reports.filter((r) => r.id !== reportId);
      setReports(updatedReports);
      localStorage.setItem(
        "contactReports",
        JSON.stringify([...updatedReports].reverse())
      );

      const unread = updatedReports.filter(
        (r) => !r.reply || r.reply.trim() === ""
      ).length;
      setUnreadCount(unread);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-green-50 via-white to-green-100 overflow-hidden">
      {/* Header with badge */}
      <motion.div
        className="flex justify-between items-center mb-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.button
          onClick={() => navigate("/admin")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gray-700 text-white px-5 py-2 rounded-lg shadow hover:bg-gray-800 transition"
        >
          🔙 Back
        </motion.button>

        {/* Unread badge */}
        <motion.div
          className="relative flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-lg border border-green-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-semibold text-green-700 text-lg">
            📨 Unread Messages:
          </span>
          <motion.span
            key={unreadCount}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`ml-2 inline-flex items-center justify-center text-white text-sm font-bold rounded-full w-8 h-8 ${
              unreadCount > 0 ? "bg-red-500" : "bg-green-500"
            }`}
          >
            {unreadCount}
          </motion.span>
        </motion.div>
      </motion.div>

      <motion.h1
        className="text-4xl font-extrabold text-green-700 mb-8 text-center md:text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        📝 User Reports & Feedback
      </motion.h1>

      {reports.length === 0 ? (
        <motion.p
          className="text-gray-500 text-lg text-center mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          No reports submitted yet.
        </motion.p>
      ) : (
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <AnimatePresence>
            {reports.map((report, idx) => (
              <motion.div
                key={report.id || idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ duration: 0.4 }}
                className={`relative bg-white p-6 rounded-2xl shadow-lg border-2 ${
                  !report.reply
                    ? "border-yellow-300 hover:border-yellow-400"
                    : "border-green-200 hover:border-green-400"
                } transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:scale-[1.02]`}
              >
                {/* Delete button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleDeleteReport(report.id)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
                  title="Delete Message"
                >
                  🗑️
                </motion.button>

                {/* User info */}
                <div className="space-y-2">
                  <p>
                    <span className="font-semibold text-green-600">Name:</span>{" "}
                    {report.name}
                  </p>
                  <p>
                    <span className="font-semibold text-green-600">Email:</span>{" "}
                    {report.email}
                  </p>
                  <p>
                    <span className="font-semibold text-green-600">
                      Subject:
                    </span>{" "}
                    {report.subject}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-green-600">
                      Message:
                    </span>{" "}
                    {report.message}
                  </p>

                  {/* Previous reply */}
                  {report.reply && (
                    <motion.p
                      className="text-blue-600 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="font-semibold">Admin Reply:</span>{" "}
                      {report.reply}
                    </motion.p>
                  )}

                  {/* Unread indicator */}
                  {!report.reply && (
                    <motion.div
                      className="flex items-center gap-2 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      <span className="inline-block w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                      <span className="text-sm text-red-600 font-medium">
                        Unread Message
                      </span>
                    </motion.div>
                  )}
                </div>

                {/* Reply Box */}
                <motion.div
                  className="mt-4 flex flex-col gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <textarea
                    placeholder="Write a reply..."
                    value={replyText[report.id] || ""}
                    onChange={(e) =>
                      handleReplyChange(report.id, e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none transition"
                    rows={2}
                  />
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSendReply(report.id)}
                    className="bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition font-semibold"
                  >
                    Send Reply
                  </motion.button>
                </motion.div>

                <p className="text-gray-400 text-sm mt-4">
                  Submitted At: {report.date}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <style jsx>{`
        @keyframes pulse-glow {
          0% {
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
          }
        }
        .hover\\:scale\\[1\\.02\\]:hover {
          animation: pulse-glow 1.2s infinite;
        }
      `}</style>
    </div>
  );
};

export default AdminReports;
