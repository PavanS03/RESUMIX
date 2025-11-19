// ✅ src/HomePage.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/resumix-logo.png";

const HomePage = () => {
  const navigate = useNavigate();

  const handleLogout = () => navigate("/feedback");

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const headerVariants = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 12, duration: 0.8 },
    },
  };

  const footerVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const footerGlow = {
    rest: { scale: 1, color: "#4b5563" },
    hover: {
      scale: 1.05,
      color: "#047857",
      transition: { type: "spring", stiffness: 200 },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* ===== Header with Animation ===== */}
      <motion.header
        className="flex justify-between items-center px-8 py-4 shadow bg-green-50 sticky top-0 z-50 backdrop-blur-sm border-b border-green-100"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        whileHover={{ backgroundColor: "#e6f7ec" }}
      >
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <motion.img
            src={logo}
            alt="RESUMIX Logo"
            className="h-12 w-auto"
            whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.6 } }}
          />
          <motion.h2
            className="text-2xl font-bold text-green-500"
            whileHover={{ scale: 1.1 }}
          >
            RESUMIX
          </motion.h2>
        </motion.div>

        <nav>
          <ul className="flex gap-6 text-gray-700 font-medium">
            {["Home", "Templates", "About", "Contact"].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ scale: 1.15, color: "#10b981" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Link
                  to={item === "Home" ? "/home" : `/${item.toLowerCase()}`}
                  className="hover:text-green-500 transition"
                >
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.button
          onClick={handleLogout}
          className="ml-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition shadow-md"
          whileHover={{ scale: 1.1, boxShadow: "0px 5px 15px rgba(239, 68, 68, 0.4)" }}
          whileTap={{ scale: 0.95 }}
        >
          Logout
        </motion.button>
      </motion.header>

      {/* ===== Hero Section ===== */}
      <motion.section
        className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-green-100 to-green-300 transition-all duration-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.img
          src={logo}
          alt="RESUMIX Logo"
          className="h-32 w-auto mb-6 drop-shadow-lg"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />

        <motion.h1
          className="text-5xl font-extrabold mb-4 text-green-600"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          Build Your Resume in Minutes
        </motion.h1>

        <motion.p
          className="text-lg mb-10 max-w-xl text-gray-700"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          Create stunning professional resumes with AI-powered suggestions and
          dynamic customization — all in one place.
        </motion.p>

        <div className="flex flex-wrap justify-center gap-6">
          <motion.button
            onClick={() => navigate("/domain-selection")}
            className="px-10 py-4 rounded-xl font-semibold shadow-lg text-white bg-green-500 hover:bg-green-600 transition transform hover:scale-105"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5 }}
          >
            🚀 Start Building
          </motion.button>

          <motion.button
            onClick={() => navigate("/ats-resume-checker")}
            className="px-10 py-4 rounded-xl font-semibold shadow-lg text-green-600 bg-white border border-green-500 hover:bg-green-100 transition transform hover:scale-105"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5 }}
          >
            🧠 Check with ATS
          </motion.button>
        </div>
      </motion.section>

      {/* ===== Features Section ===== */}
      <motion.section
        className="grid md:grid-cols-3 gap-6 px-8 py-16 max-w-6xl mx-auto"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[
          {
            title: "📑 Multiple Templates",
            desc: "Choose from professional, modern, and creative designs that fit every career level.",
          },
          {
            title: "🤖 AI-Powered Builder",
            desc: "Smart AI suggests bullet points, optimizes phrasing, and tailors content to your field.",
          },
          {
            title: "⚡ Fast & Simple",
            desc: "Fill out details once — our system automatically formats, reviews, and exports your resume.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition"
            variants={fadeUp}
            whileHover={{ scale: 1.05, rotate: 1 }}
          >
            <h3 className="text-xl font-bold text-green-500 mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* ===== How It Works Section ===== */}
      <section className="bg-green-50 py-16 text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-10">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8 px-6 max-w-5xl mx-auto">
          {[
            {
              step: "1",
              title: "Choose a Template",
              desc: "Pick a design that matches your style.",
            },
            {
              step: "2",
              title: "Fill Your Details",
              desc: "Enter your name, email, phone, and more.",
            },
            {
              step: "3",
              title: "Download & Share",
              desc: "Export your resume as a PDF instantly.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.3, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-4xl font-extrabold text-green-500 mb-4"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                {item.step}
              </motion.div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Footer with Animations ===== */}
      <motion.footer
        className="bg-white shadow-inner text-center py-6 text-gray-600 border-t border-gray-200 relative overflow-hidden"
        variants={footerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-green-100/40 to-transparent opacity-0"
          animate={{
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.span
          className="relative inline-block cursor-pointer z-10"
          variants={footerGlow}
          initial="rest"
          whileHover="hover"
        >
          © 2025 RESUMIX | Designed by You
        </motion.span>
      </motion.footer>
    </div>
  );
};

export default HomePage;
