import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

const UserDetails = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Get selections from localStorage
  const domain = localStorage.getItem("selectedDomain");
  const experience = localStorage.getItem("selectedExperience");
  const template = localStorage.getItem("selectedTemplateType");

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare user data object
    const userData = {
      ...form,
      domain,
      experience,
      template,
      createdAt: new Date().toISOString(),
    };

    // Save individual user for session
    localStorage.setItem("userDetails", JSON.stringify(userData));

    // Save to global registered users list
    const existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    existingUsers.push(userData);
    localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

    // Log for verification
    console.log("✅ User Registered:", userData);

    alert("User details saved successfully!");

    // Redirect to Resume Builder
    navigate("/resume-builder");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 flex flex-col items-center justify-center relative overflow-hidden p-6">
      {/* ===== Background Circles ===== */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-green-300 rounded-full blur-3xl opacity-30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-48 h-48 bg-emerald-400 rounded-full blur-3xl opacity-25"
        animate={{ scale: [1.2, 0.8, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />

      {/* ===== Navigation Buttons ===== */}
      <div className="absolute top-6 left-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/home")}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-full shadow-md hover:bg-green-700 transition"
        >
          <Home size={18} /> Home
        </motion.button>
      </div>

      <div className="absolute top-6 right-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/select-template")}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700 transition"
        >
          <ArrowLeft size={18} /> Back
        </motion.button>
      </div>

      {/* ===== Page Title ===== */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4 text-center drop-shadow-sm"
      >
        Enter Your Details
      </motion.h1>

      {/* ===== Selection Summary ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center items-center gap-4 mb-8"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2 rounded-full shadow-md font-semibold flex items-center gap-2"
        >
          🌐 Domain:{" "}
          <span className="text-yellow-100">{domain || "Not Selected"}</span>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
          className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-5 py-2 rounded-full shadow-md font-semibold flex items-center gap-2"
        >
          ⚙️ Experience:{" "}
          <span className="text-yellow-100">{experience || "Not Selected"}</span>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, delay: 1 }}
          className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-5 py-2 rounded-full shadow-md font-semibold flex items-center gap-2"
        >
          📄 Template:{" "}
          <span className="text-yellow-100">{template || "Not Selected"}</span>
        </motion.div>
      </motion.div>

      {/* ===== Description ===== */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-emerald-700 mb-10 text-center max-w-2xl leading-relaxed"
      >
        Please provide your basic details to personalize and generate your resume.
      </motion.p>

      {/* ===== User Form ===== */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md space-y-6 border border-green-100"
      >
        <div>
          <label className="block font-semibold text-emerald-800">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border border-green-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block font-semibold text-emerald-800">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border border-green-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="block font-semibold text-emerald-800">
            Phone Number
          </label>
          <input
            id="phone"
            type="text"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full border border-green-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="+91 9876543210"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-600 to-green-500 text-white py-3 rounded-md font-semibold hover:shadow-lg transition"
        >
          Continue to Resume →
        </motion.button>
      </motion.form>

      {/* ===== Footer ===== */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-14 text-emerald-700 text-sm text-center"
      >
        
      </motion.footer>
    </div>
  );
};

export default UserDetails;
