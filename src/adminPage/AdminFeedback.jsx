import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Search, Trash2, Download } from "lucide-react";

const AdminFeedback = () => {
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");
  const feedbackRef = useRef();

  // ✅ Load feedbacks from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("feedbackData")) || [];
    setFeedbacks(stored);
  }, []);

  // ✅ Delete one feedback
  const handleDelete = (index) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;
    const updated = feedbacks.filter((_, i) => i !== index);
    setFeedbacks(updated);
    localStorage.setItem("feedbackData", JSON.stringify(updated));
  };

  // ✅ Clear all feedbacks
  const clearAll = () => {
    if (!window.confirm("This will delete all feedbacks. Continue?")) return;
    localStorage.removeItem("feedbackData");
    setFeedbacks([]);
  };

  // ✅ Download as PDF
  const downloadFeedbacks = async () => {
    if (!feedbackRef.current) return;
    const canvas = await html2canvas(feedbackRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
    pdf.save("User_Feedback_Report.pdf");
  };

  // ✅ Filtered list
  const filtered = feedbacks.filter(
    (f) =>
      f.name?.toLowerCase().includes(search.toLowerCase()) ||
      f.email?.toLowerCase().includes(search.toLowerCase()) ||
      f.message?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-8 relative overflow-hidden">
      {/* ===== Floating Background Effects ===== */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-25"
        animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-48 h-48 bg-emerald-300 rounded-full blur-3xl opacity-25"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />

      {/* ===== Header ===== */}
      <motion.header
        className="flex justify-between items-center mb-8 bg-white/80 p-4 rounded-2xl shadow-lg backdrop-blur-md border border-green-100"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-green-700">💬 User Feedbacks</h1>

        <div className="flex gap-2">
          <motion.button
            onClick={downloadFeedbacks}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            <Download size={16} /> PDF
          </motion.button>
          <motion.button
            onClick={clearAll}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            <Trash2 size={16} /> Clear All
          </motion.button>
          <motion.button
            onClick={() => navigate("/admin")}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            🔙 Back
          </motion.button>
        </div>
      </motion.header>

      {/* ===== Search Bar ===== */}
      <div className="relative mb-6 max-w-3xl mx-auto">
        <Search
          size={18}
          className="absolute left-3 top-3 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search feedback by name, email or message..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      {/* ===== Feedback Cards ===== */}
      <div ref={feedbackRef}>
        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 mt-20 text-lg">
            ⚠️ No feedback found.
          </div>
        ) : (
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <AnimatePresence>
              {filtered.map((fb, i) => (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white shadow-lg rounded-2xl p-6 border border-green-200 hover:shadow-2xl transition"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-green-700">
                      {fb.name}
                    </h3>
                    <span className="text-yellow-500 text-sm">
                      {"⭐".repeat(Number(fb.rating) || 0)}
                    </span>
                  </div>

                  <p className="text-gray-700 text-sm mb-3">{fb.message}</p>
                  <p className="text-gray-500 text-xs">{fb.email}</p>
                  <p className="text-gray-400 text-xs mt-1">{fb.date}</p>

                  <div className="flex justify-end mt-4">
                    <button
                      onClick={() => handleDelete(i)}
                      className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* ===== Footer ===== */}
      <footer className="mt-12 text-center text-gray-600 text-sm">
        © 2025 RESUMIX | Feedback Management Panel
      </footer>
    </div>
  );
};

export default AdminFeedback;
