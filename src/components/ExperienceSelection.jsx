import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

const experiences = [
  {
    title: "Fresher",
    years: "0 - 1 Years",
    description:
      "For students, interns, and recent graduates entering the industry.",
    color: "from-emerald-500 to-green-400",
    icon: "🌱",
  },
  {
    title: "Intermediate",
    years: "1 - 3 Years",
    description:
      "For professionals with hands-on project or internship experience.",
    color: "from-teal-500 to-emerald-600",
    icon: "🚀",
  },
  {
    title: "Experienced",
    years: "3+ Years",
    description:
      "For experts and managers seeking leadership or senior roles.",
    color: "from-green-700 to-emerald-500",
    icon: "🏆",
  },
];

const ExperienceSelection = () => {
  const navigate = useNavigate();
  const selectedDomain = localStorage.getItem("selectedDomain");

  const handleSelect = (experience) => {
    localStorage.setItem("selectedExperience", experience);
    navigate("/select-template"); // Next page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 flex flex-col items-center justify-center relative overflow-hidden p-6">
      {/* ===== Floating Background Circles ===== */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-emerald-300 rounded-full blur-3xl opacity-30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-48 h-48 bg-green-400 rounded-full blur-3xl opacity-25"
        animate={{ scale: [1.2, 0.8, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />

      {/* ===== Header Buttons ===== */}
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
          onClick={() => navigate("/domain-selection")}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700 transition"
        >
          <ArrowLeft size={18} /> Back
        </motion.button>
      </div>

      {/* ===== Title ===== */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-emerald-900 mb-6 text-center drop-shadow-sm"
      >
        Select Your Experience Level
      </motion.h1>

      {/* ===== Domain Badge ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="mb-10"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-full shadow-md font-semibold flex items-center gap-2"
        >
          💼 Domain:{" "}
          <span className="text-yellow-100">
            {selectedDomain || "Not Selected"}
          </span>
        </motion.div>
      </motion.div>

      {/* ===== Subtitle ===== */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-emerald-700 mb-10 text-center max-w-2xl leading-relaxed"
      >
        Choose your experience level to tailor your resume with the best
        templates suited for your journey.
      </motion.p>

      {/* ===== Experience Cards ===== */}
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl w-full px-4">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{
              scale: 1.07,
              rotate: 1,
              boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4)",
            }}
            onClick={() => handleSelect(exp.title)}
            className={`cursor-pointer rounded-3xl shadow-lg text-white bg-gradient-to-r ${exp.color} p-10 hover:shadow-2xl transition-transform`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="text-6xl"
              >
                {exp.icon}
              </motion.div>
              <h2 className="text-2xl font-semibold">{exp.title}</h2>
              <p className="text-sm opacity-90">{exp.years}</p>
              <p className="text-sm opacity-90">{exp.description}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-5 bg-white text-emerald-800 px-6 py-2 rounded-full font-medium hover:bg-emerald-50 transition"
              >
                Select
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

export default ExperienceSelection;
