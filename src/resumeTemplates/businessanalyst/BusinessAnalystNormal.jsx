import React, { useState } from "react";
import { motion } from "framer-motion";

const BusinessAnalystNormal = () => {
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
          className="px-3 py-1 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-full text-xs shadow-sm"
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
        <h2 className="text-xl font-semibold text-center text-teal-700">
          Business Analyst Resume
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
        <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white text-center p-6">
          <h1 className="text-3xl font-bold">
            {form.name || "Neha Kapoor"}
          </h1>
          <p className="text-sm">
            {form.title || "Business Analyst"} •{" "}
            {form.email || "neha.kapoor@email.com"} •{" "}
            {form.phone || "+91 9876543210"}
          </p>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* Left Column */}
          <div className="lg:w-1/3 space-y-4">
            <section>
              <h3 className="text-teal-700 font-semibold border-b pb-1">
                Profile
              </h3>
              <p className="text-sm mt-2 text-gray-700">
                {form.profile ||
                  "Analytical and detail-oriented Business Analyst skilled in requirement gathering, stakeholder communication, and data-driven decision-making."}
              </p>
            </section>

            <section>
              <h3 className="text-teal-700 font-semibold border-b pb-1">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {getSkills(
                  form.skills ||
                    "Excel, Power BI, SQL, Tableau, Agile, Jira, Business Process Modeling"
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
                    "MBA in Business Analytics - IIM Bangalore (2022)\nBBA in Finance - Delhi University (2020)"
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
                    "Sales Forecasting Dashboard – Power BI\nCustomer Retention Analysis – SQL + Excel\nAgile Workflow Optimization – Jira Project"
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
                    "Certified Business Analysis Professional (CBAP)\nMicrosoft Power BI Data Analyst – Associate"
                )}
              </ul>
            </section>
          </div>
        </div>

        <footer className="bg-gray-100 text-center py-3 text-xs text-gray-500">
         
        </footer>
      </motion.div>
    </div>
  );
};

export default BusinessAnalystNormal;
