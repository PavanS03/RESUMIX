import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

const templates = [
  {
    type: "normal",
    title: "Normal Header Template",
    description:
      "A clean, minimalistic layout with a simple header and modern design.",
    color: "from-emerald-500 to-green-400",
    icon: "📄",
  },
  {
    type: "photo",
    title: "Photo Header Template",
    description:
      "A professional template featuring your profile photo with elegant styling.",
    color: "from-green-600 to-teal-500",
    icon: "📸",
  },
];

const TemplateSelection = () => {
  const navigate = useNavigate();
  const selectedDomain = localStorage.getItem("selectedDomain");
  const selectedExperience = localStorage.getItem("selectedExperience");

  const handleSelect = (templateType) => {
    localStorage.setItem("selectedTemplateType", templateType);
    navigate("/user-details"); // ✅ Go to user details page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 flex flex-col items-center justify-center relative overflow-hidden p-6">
      {/* Decorative background circles */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-emerald-300 rounded-full blur-3xl opacity-30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-green-400 rounded-full blur-3xl opacity-25"
        animate={{ scale: [1.2, 0.8, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />

      {/* ===== Header Buttons ===== */}
      <div className="absolute top-6 left-6 flex gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/experience-selection")}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700 transition"
        >
          <ArrowLeft size={18} /> Back
        </motion.button>
      </div>

      <div className="absolute top-6 right-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/home")}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-full shadow-md hover:bg-green-700 transition"
        >
          <Home size={18} /> Home
        </motion.button>
      </div>

      {/* ===== Title ===== */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-emerald-900 mb-6 text-center drop-shadow-sm"
      >
        Select Your Template Style
      </motion.h1>

      {/* ===== Selected Domain & Experience Badges ===== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center items-center gap-4 mb-10"
      >
        {/* Domain Badge */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-full shadow-md font-semibold flex items-center gap-2"
        >
          🌐 Domain:{" "}
          <span className="text-yellow-100">{selectedDomain || "Not Selected"}</span>
        </motion.div>

        {/* Experience Badge */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
          className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-6 py-2 rounded-full shadow-md font-semibold flex items-center gap-2"
        >
          ⚙️ Experience:{" "}
          <span className="text-yellow-100">{selectedExperience || "Not Selected"}</span>
        </motion.div>
      </motion.div>

      {/* ===== Subtitle ===== */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-emerald-700 mb-10 text-center max-w-2xl leading-relaxed"
      >
        Choose your preferred resume layout to continue building your personalized resume.
      </motion.p>

      {/* ===== Template Cards ===== */}
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 max-w-5xl w-full px-4">
        {templates.map((template, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{
              scale: 1.07,
              rotate: 1,
              boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4)",
            }}
            onClick={() => handleSelect(template.type)}
            className={`cursor-pointer rounded-3xl shadow-lg text-white bg-gradient-to-r ${template.color} p-10 hover:shadow-2xl transition-transform`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="text-6xl animate-bounce">{template.icon}</div>
              <h2 className="text-2xl font-semibold">{template.title}</h2>
              <p className="text-sm opacity-90 max-w-xs">
                {template.description}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-5 bg-white text-emerald-800 px-6 py-2 rounded-full font-medium hover:bg-emerald-50 transition"
              >
                Select Template
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </div>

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

export default TemplateSelection;
