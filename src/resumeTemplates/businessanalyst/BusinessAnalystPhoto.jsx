import React, { useState } from "react";
import { motion } from "framer-motion";

const BusinessAnalystPhoto = () => {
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
    photo: null,
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "photo" && files && files[0]) {
      const reader = new FileReader();
      reader.onload = (evt) =>
        setForm((prev) => ({ ...prev, photo: evt.target.result }));
      reader.readAsDataURL(files[0]);
    } else {
      setForm((prev) => ({ ...prev, [id]: value }));
    }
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
          className="px-3 py-1 bg-gradient-to-r from-teal-700 to-blue-600 text-white rounded-full text-xs shadow-sm"
        >
          {s.trim()}
        </span>
      ));

  return (
    <div className="p-8 flex flex-col lg:flex-row gap-8">
      {/* === Form Section === */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="lg:w-1/3 bg-white p-6 rounded-2xl shadow-lg space-y-4"
      >
        <h2 className="text-xl font-semibold text-center text-teal-700">
          Business Analyst Resume (Photo Layout)
        </h2>

        <label className="block font-semibold">Upload Photo:</label>
        <input
          id="photo"
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="w-full border rounded-md p-2 text-sm"
        />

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

      {/* === Resume Preview Section === */}
      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        id="resumePreview"
        className="lg:w-2/3 bg-white shadow-lg rounded-2xl overflow-hidden"
      >
        {/* Header with Photo */}
        <header className="relative bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white text-center py-12">
          {form.photo && (
            <motion.img
              src={form.photo}
              alt="Profile"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-28 h-28 rounded-full object-cover border-4 border-white mx-auto shadow-lg"
            />
          )}
          <h1 className="text-3xl font-bold mt-4">
            {form.name || "Neha Kapoor"}
          </h1>
          <p className="text-sm mt-1">
            {form.title || "Business Analyst"}
          </p>
          <p className="text-xs mt-1">
            {form.email || "neha.kapoor@email.com"} •{" "}
            {form.phone || "+91 9876543210"}
          </p>
        </header>

        {/* Resume Body */}
        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* Left Column */}
          <div className="lg:w-1/3 space-y-4">
            <section>
              <h3 className="text-teal-700 font-semibold border-b pb-1">
                Profile
              </h3>
              <p className="text-sm mt-2 text-gray-700">
                {form.profile ||
                  "Strategic Business Analyst with expertise in bridging the gap between business needs and technical solutions. Skilled in reporting, data visualization, and stakeholder engagement."}
              </p>
            </section>

            <section>
              <h3 className="text-teal-700 font-semibold border-b pb-1">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {getSkills(
                  form.skills ||
                    "Excel, Power BI, SQL, Tableau, Agile, Jira, Requirement Analysis"
                )}
              </div>
            </section>

            <section>
              <h3 className="text-teal-700 font-semibold border-b pb-1">
                Education
              </h3>
              <ul className="text-sm mt-2 text-gray-700 list-disc list-inside">
                {getList(
                  form.education ||
                    "MBA in Business Analytics - IIM Ahmedabad (2022)\nBBA in Finance - Delhi University (2020)"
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
                    "Market Trend Analysis – SQL + Power BI\nCustomer Churn Dashboard – Excel + DAX\nKPI Tracking & Forecasting – Tableau"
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
                    "Certified Business Analysis Professional (CBAP)\nData Analytics for Business – Coursera"
                )}
              </ul>
            </section>
          </div>
        </div>

        <footer className="bg-gray-100 text-center py-3 text-xs text-gray-500">
          © 2025 Business Analyst Resume (Photo Layout)
        </footer>
      </motion.div>
    </div>
  );
};

export default BusinessAnalystPhoto;
