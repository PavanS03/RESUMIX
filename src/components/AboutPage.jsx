// src/components/AboutPage.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#E6F4EA] text-gray-900">
      {/* Header Section */}
      <section className="text-center py-16 bg-green-200 text-green-900">
        <motion.h1
          className="text-5xl font-extrabold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About RESUMIX
        </motion.h1>
        <motion.p
          className="text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          RESUMIX is a modern web-based Resume Builder that helps students,
          job-seekers, and professionals create polished resumes easily.
        </motion.p>

        {/* Back Button */}
        <motion.button
          onClick={() => navigate("/home")} // ✅ Updated to navigate to HomePage
          className="mt-6 px-6 py-2 bg-green-400 text-white rounded-lg hover:bg-green-500 transition"
          whileHover={{ scale: 1.05 }}
        >
          ← Back to Home
        </motion.button>
      </section>

      {/* Features Section */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-green-700 text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Key Features
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "📑 Multiple Templates", desc: "Choose from modern, professional, and creative designs." },
            { title: "⚡ Easy Customization", desc: "Fill in your details and get a polished resume instantly." },
            { title: "📥 One-Click Download", desc: "Export resumes in PDF format easily." },
            { title: "🤖 AI Suggestions", desc: "Generate skills, summaries, and bullet points (future)." },
            { title: "✅ ATS-Friendly", desc: "Ensure resumes pass Applicant Tracking Systems." },
            { title: "📱 Responsive Design", desc: "Works seamlessly on desktop and mobile." },
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-xl font-bold text-green-700 mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="bg-white py-16 shadow-inner">
        <motion.h2
          className="text-3xl font-bold text-green-700 text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Technology Stack
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-6 text-lg font-medium">
          {["React.js", "Tailwind CSS", "Framer Motion", "Node.js / Firebase", "MongoDB"].map((tech, i) => (
            <motion.span
              key={i}
              className="px-5 py-2 bg-green-100 text-green-700 rounded-full shadow hover:bg-green-200 transition"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </section>

      {/* Why Choose RESUMIX */}
      <section className="px-8 py-16 max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold text-green-700 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Why Choose RESUMIX?
        </motion.h2>
        <motion.p
          className="text-lg text-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          RESUMIX saves time, ensures a professional look, and is beginner-friendly yet
          powerful enough for professionals.
        </motion.p>
      </section>

      {/* Future Scope */}
      <section className="bg-green-50 py-16">
        <motion.h2
          className="text-3xl font-bold text-green-700 text-center mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Future Scope
        </motion.h2>
        <ul className="max-w-3xl mx-auto list-disc list-inside text-lg text-gray-700 space-y-3">
          {[
            
            "Integration with LinkedIn & job portals",
            "Multi-language support",
            "Smart career suggestions",
          ].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.3, duration: 0.8 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <motion.footer
        className="bg-[#CDE8D7] shadow-inner text-center py-4 text-green-900"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        © 2025 RESUMIX | Designed with ❤️
      </motion.footer>
    </div>
  );
};

export default AboutPage;
