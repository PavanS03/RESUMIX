// ✅ src/components/VisualDesignerTemplate.jsx
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const VisualDesignerTemplate = () => {
  const navigate = useNavigate();
  const resumeRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    skills: "",
    projects: "",
    campaigns: "",
    achievements: "",
    portfolio: "",
    contact: "",
  });

  const [showPreview, setShowPreview] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Print Resume
  const handlePrint = () => {
    setShowPreview(false);
    setTimeout(() => {
      window.print();
      setTimeout(() => setShowPreview(true), 500);
    }, 300);
  };

  // ✅ Download Text Version
  const handleDownload = () => {
    const text = `
Visual Designer Resume

Name: ${formData.name}
Title: ${formData.title}

Skills:
${formData.skills}

Projects:
${formData.projects}

Marketing Campaigns:
${formData.campaigns}

Achievements:
${formData.achievements}

Portfolio:
${formData.portfolio}

Contact:
${formData.contact}
    `.trim();

    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "VisualDesigner_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-8 bg-gradient-to-br from-[#FFF9F5] via-[#FFEFE8] to-[#FFECE6] text-gray-800 relative overflow-hidden">
      {/* Navigation Buttons */}
      <motion.div
        className="flex justify-between w-full max-w-6xl mb-8 z-10 print:hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-[#FFD3B6] text-gray-800 px-5 py-2 rounded-md font-semibold hover:bg-[#FFBFBF] transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-[#FFD3B6] text-gray-800 px-5 py-2 rounded-md font-semibold hover:bg-[#FFBFBF] transition"
        >
          Home
        </button>
      </motion.div>

      {/* Input and Preview Layout */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl z-10 print:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Input Panel */}
        <motion.div
          className="bg-white border border-[#FFD3B6] rounded-xl shadow-lg p-8 backdrop-blur-md"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-[#F76C6C] mb-6 text-center">
            Visual Designer Template
          </h1>

          {[
            { label: "Full Name", name: "name" },
            { label: "Professional Title", name: "title" },
          ].map((field) => (
            <InputField
              key={field.name}
              label={field.label}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
            />
          ))}

          {[
            "skills",
            "projects",
            "campaigns",
            "achievements",
            "portfolio",
            "contact",
          ].map((section) => (
            <Section
              key={section}
              title={section.charAt(0).toUpperCase() + section.slice(1)}
              name={section}
              value={formData[section]}
              onChange={handleChange}
            />
          ))}
        </motion.div>

        {/* Live Preview */}
        {showPreview && (
          <motion.div
            className="bg-[#FFFDFB] border border-[#FFD3B6] rounded-xl shadow-md p-8"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-[#F76C6C] mb-4 text-center">
              Live Preview
            </h2>
            <PreviewContent formData={formData} />
          </motion.div>
        )}
      </motion.div>

      {/* Print Layout (Visible only during printing) */}
      <div
        ref={resumeRef}
        className="hidden print:block bg-white text-gray-800 p-10 w-[210mm] h-[297mm] mx-auto border border-gray-300 rounded-md shadow-sm"
      >
        <h1 className="text-4xl font-bold text-[#F76C6C] text-center mb-2">
          {formData.name || "Your Name"}
        </h1>
        <p className="text-center text-lg text-gray-600 mb-6">
          {formData.title || "Your Title"}
        </p>

        <div className="space-y-5">
          <PrintSection title="Skills" content={formData.skills} />
          <PrintSection title="Projects" content={formData.projects} />
          <PrintSection
            title="Marketing Campaigns"
            content={formData.campaigns}
          />
          <PrintSection title="Achievements" content={formData.achievements} />
          <PrintSection title="Portfolio" content={formData.portfolio} />
          <PrintSection title="Contact" content={formData.contact} />
        </div>
      </div>

      {/* Buttons */}
      <motion.div
        className="flex gap-6 mt-10 z-10 print:hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={handlePrint}
          className="bg-gradient-to-r from-[#FFBFBF] to-[#FFD3B6] text-gray-900 px-8 py-3 rounded-lg font-semibold hover:from-[#FF9A8B] hover:to-[#FFD0A3] transition"
        >
          Print Resume
        </button>
        <button
          onClick={handleDownload}
          className="bg-gradient-to-r from-[#FFBFBF] to-[#FFD3B6] text-gray-900 px-8 py-3 rounded-lg font-semibold hover:from-[#FF9A8B] hover:to-[#FFD0A3] transition"
        >
          Download Text
        </button>
      </motion.div>
    </div>
  );
};

// ✅ Input Field
const InputField = ({ label, name, value, onChange }) => (
  <div className="mb-4">
    <label className="block text-[#F76C6C] font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Enter ${label.toLowerCase()}`}
      className="w-full p-2 bg-white text-gray-700 border border-[#FFD3B6] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F76C6C]"
    />
  </div>
);

// ✅ Textarea Section
const Section = ({ title, name, value, onChange }) => (
  <div className="mb-5">
    <h2 className="text-lg text-[#F76C6C] font-semibold mb-2">{title}</h2>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Write your ${title.toLowerCase()} here...`}
      className="w-full p-3 bg-white text-gray-700 border border-[#FFD3B6] rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-[#F76C6C]"
    ></textarea>
  </div>
);

// ✅ Live Preview
const PreviewContent = ({ formData }) => (
  <div>
    {Object.entries(formData).map(([key, value]) => (
      <div key={key} className="mb-4">
        <h3 className="text-lg text-[#F76C6C] font-semibold mb-1 capitalize">
          {key}:
        </h3>
        <p className="text-gray-700 whitespace-pre-wrap">
          {value || <em>No content yet.</em>}
        </p>
      </div>
    ))}
  </div>
);

// ✅ Print Layout Section
const PrintSection = ({ title, content }) => (
  <div>
    <h2 className="text-xl font-semibold text-[#F76C6C] mb-2">{title}</h2>
    <p className="text-gray-700 whitespace-pre-wrap">
      {content || "Not provided."}
    </p>
  </div>
);

export default VisualDesignerTemplate;
