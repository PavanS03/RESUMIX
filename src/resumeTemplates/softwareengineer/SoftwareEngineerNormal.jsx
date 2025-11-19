import React, { useState } from "react";
import { motion } from "framer-motion";

const SoftwareEngineerNormal = () => {
  const [form, setForm] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    profile: "",
    skills: "",
    education: "",
    projects: "",
    certifications: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });
  };

  const getList = (text) =>
    text.split("\n").filter(Boolean).map((line, i) => <li key={i}>{line}</li>);

  const getSkills = (text) =>
    text
      .split(",")
      .filter(Boolean)
      .map((s, i) => (
        <span
          key={i}
          className="px-3 py-1 bg-blue-700 text-white rounded-full text-xs shadow-sm"
        >
          {s.trim()}
        </span>
      ));

  return (
    <div className="p-8 flex flex-col lg:flex-row gap-8">
      {/* === Form === */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="lg:w-1/3 bg-white p-6 rounded-2xl shadow-lg space-y-4"
      >
        <h2 className="text-xl font-semibold text-center text-blue-700">
          Software Engineer Resume
        </h2>

        {[
          "name",
          "title",
          "email",
          "phone",
          "profile",
          "skills",
          "education",
          "projects",
          "certifications",
        ].map((id) => (
          <div key={id}>
            <label className="font-semibold capitalize">{id}</label>
            {["profile", "education", "projects", "certifications"].includes(
              id
            ) ? (
              <textarea
                id={id}
                value={form[id]}
                onChange={handleChange}
                className="w-full border rounded-md p-2 text-sm"
                rows="2"
              ></textarea>
            ) : (
              <input
                id={id}
                type="text"
                value={form[id]}
                onChange={handleChange}
                className="w-full border rounded-md p-2 text-sm"
              />
            )}
          </div>
        ))}
      </motion.div>

      {/* === Resume Preview === */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        id="resumePreview"
        className="lg:w-2/3 bg-white shadow-lg rounded-2xl overflow-hidden"
      >
        <header className="bg-gradient-to-r from-gray-900 via-blue-800 to-gray-700 text-white text-center p-6">
          <h1 className="text-3xl font-bold">
            {form.name || "Rohit Verma"}
          </h1>
          <p className="text-sm">
            {form.title || "Software Engineer"} •{" "}
            {form.email || "rohit.verma@email.com"} •{" "}
            {form.phone || "+91 9876543210"}
          </p>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* Left Column */}
          <div className="lg:w-1/3 space-y-4">
            <section>
              <h3 className="text-blue-700 font-semibold border-b pb-1">
                Profile
              </h3>
              <p className="text-sm mt-2 text-gray-700">
                {form.profile ||
                  "Software Engineer with strong experience in full-stack development, problem-solving, and system architecture design."}
              </p>
            </section>

            <section>
              <h3 className="text-blue-700 font-semibold border-b pb-1">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {getSkills(
                  form.skills ||
                    "Java, C++, Python, React, Node.js, REST APIs, SQL"
                )}
              </div>
            </section>

            <section>
              <h3 className="text-blue-700 font-semibold border-b pb-1">
                Education
              </h3>
              <ul className="text-sm mt-2 text-gray-700 list-disc list-inside">
                {getList(
                  form.education ||
                    "B.Tech in Computer Science - IIT Delhi (2022)"
                )}
              </ul>
            </section>
          </div>

          {/* Right Column */}
          <div className="lg:w-2/3 space-y-4">
            <section>
              <h3 className="text-gray-800 font-semibold border-b pb-1">
                Projects
              </h3>
              <ul className="text-sm mt-2 text-gray-700 list-disc list-inside">
                {getList(
                  form.projects ||
                    "Online IDE - Built a compiler using Docker and Node.js\nTask Management System - MERN Stack Web App\nChat Application - Socket.io & React"
                )}
              </ul>
            </section>

            <section>
              <h3 className="text-gray-800 font-semibold border-b pb-1">
                Certifications
              </h3>
              <ul className="text-sm mt-2 text-gray-700 list-disc list-inside">
                {getList(
                  form.certifications ||
                    "AWS Certified Developer – Associate\nData Structures and Algorithms – Coursera"
                )}
              </ul>
            </section>
          </div>
        </div>

        <footer className="bg-gray-100 text-center py-3 text-xs text-gray-500">
          © 2025 Software Engineer Resume (Normal Layout)
        </footer>
      </motion.div>
    </div>
  );
};

export default SoftwareEngineerNormal;
