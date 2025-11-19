// src/components/AnimationPage.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/resumix-logo.png"; // ✅ Make sure your logo exists

const AnimationPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/register"); // 👈 Auto redirect after 5 seconds
    }, 7000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 text-gray-800 relative">
      {/* Logo Animation */}
      <motion.img
        src={logo}
        alt="RESUMIX Logo"
        className="h-24 w-auto mb-6 drop-shadow-xl"
        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Title Animation */}
      <motion.h1
        className="text-4xl font-extrabold text-green-600 tracking-wide"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        RESUMIX
      </motion.h1>

      {/* Tagline Animation */}
      <motion.p
        className="mt-3 text-lg text-gray-700 italic"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        Build your resume in minutes...
      </motion.p>

      {/* Typing Animation */}
      <motion.div
        className="mt-8 bg-white rounded-lg shadow-lg px-6 py-3 text-gray-700 text-sm font-mono border border-green-200"
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: "auto" }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 2.2,
            duration: 0.5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          ✍️ Preparing your perfect resume...
        </motion.span>
      </motion.div>

      {/* Skip Button */}
      <motion.button
        onClick={() => navigate("/register")}
        className="absolute bottom-10 bg-green-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-green-600 transition"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Skip →
      </motion.button>
    </div>
  );
};

export default AnimationPage;
