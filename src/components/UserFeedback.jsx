import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const UserFeedback = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: "",
    message: "",
  });

  // ✅ Fetch current logged-in user and prefill
  useEffect(() => {
    // Try fetching user details from localStorage
    const savedUser =
      JSON.parse(localStorage.getItem("loggedInUser")) ||
      JSON.parse(localStorage.getItem("userDetails")) ||
      JSON.parse(localStorage.getItem("user")) ||
      {};

    if (savedUser) {
      setForm((prev) => ({
        ...prev,
        name: savedUser.name || "",
        email: savedUser.email || "",
      }));
    }
  }, []);

  // ✅ Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle feedback submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.rating) {
      alert("⭐ Please select a rating before submitting!");
      return;
    }

    const storedFeedbacks = JSON.parse(localStorage.getItem("feedbackData")) || [];
    const newFeedback = {
      ...form,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem("feedbackData", JSON.stringify([...storedFeedbacks, newFeedback]));

    alert("🎉 Thank you for your feedback!");
    setForm({ name: form.name, email: form.email, rating: "", message: "" }); // Keep name/email

    // Redirect to Register Page
    navigate("/register");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Floating background effects */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-green-200 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-25"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />

      {/* Title */}
      <motion.h1
        className="text-4xl sm:text-5xl font-extrabold text-green-600 mb-10 text-center drop-shadow-md"
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        💬 Share Your Feedback
      </motion.h1>

      {/* Feedback Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-lg border border-green-200"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid gap-4">
          {/* Name Field */}
          <div>
            <label className="block text-green-700 font-medium mb-1">
              Full Name
            </label>
            <input
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
              className="border w-full p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-green-700 font-medium mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="border w-full p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          {/* ⭐ Rating Section */}
          <div className="flex items-center justify-between">
            <label className="font-medium text-green-700">Rating:</label>
            <div className="flex gap-2 text-2xl">
              {[1, 2, 3, 4, 5].map((r) => (
                <motion.span
                  key={r}
                  onClick={() => setForm({ ...form, rating: r })}
                  whileTap={{ scale: 0.8 }}
                  className={`cursor-pointer ${
                    form.rating >= r ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ⭐
                </motion.span>
              ))}
            </div>
          </div>

          {/* Message Box */}
          <div>
            <label className="block text-green-700 font-medium mb-1">
              Feedback Message
            </label>
            <textarea
              name="message"
              placeholder="Write your feedback..."
              value={form.message}
              onChange={handleChange}
              rows="4"
              required
              className="border w-full p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-md transition font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Submit Feedback
          </motion.button>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-3">
            <motion.button
              type="button"
              onClick={() => navigate("/home")}
              className="text-green-600 hover:underline"
              whileHover={{ scale: 1.1 }}
            >
              ← Back to Home
            </motion.button>
            <motion.button
              type="button"
              onClick={() => navigate("/register")}
              className="text-gray-600 hover:underline"
              whileHover={{ scale: 1.1 }}
            >
              Skip →
            </motion.button>
          </div>
        </div>
      </motion.form>
    </div>
  );
};

export default UserFeedback;
