import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Reusable Input Field
const InputField = ({ label, name, value, onChange, placeholder, required }) => (
  <div className="mb-4">
    <label className="block text-teal-900 font-medium mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full p-2 border border-sky-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white"
    />
  </div>
);

// Reusable Textarea
const Section = ({ label, name, value, onChange, placeholder, required }) => (
  <motion.div
    className="mb-4"
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <label className="block text-teal-900 font-medium mb-1">{label}</label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full p-2 border border-sky-300 rounded-md h-20 resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white"
    />
  </motion.div>
);

// Preview Field
const ContentPreview = ({ label, content }) => (
  <div className="mb-3">
    <h3 className="text-sm font-semibold text-teal-900 mb-1">{label}:</h3>
    <p className="text-gray-800 whitespace-pre-wrap">{content || "—"}</p>
  </div>
);

const CompactTemplate = () => {
  const navigate = useNavigate();
  const previewRef = useRef();

  // All fields including added ones
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    author: "",
    date: "",
    userContent: "",
    notes: "",
    references: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Print Template
  const handlePrint = () => {
    const printContent = previewRef.current;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Compact Template</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #e0f7fa; color: #134e4a; margin: 40px; }
            h1,h2,h3 { color: #0891b2; }
            .compact-template { border: 1px solid #7dd3fc; padding: 16px; border-radius: 12px; background: #fff; }
          </style>
        </head>
        <body>${printContent.innerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // Download Template
  const handleDownload = () => {
    const text = `
Compact Template

Title: ${formData.title}
Subtitle: ${formData.subtitle}
Author: ${formData.author}
Date: ${formData.date}

Content:
${formData.userContent}

Notes:
${formData.notes}

References:
${formData.references}
    `;
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "Compact_Template.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(element.href);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-tr from-sky-100 via-cyan-100 to-teal-100 overflow-hidden relative">
      {/* Decorative Gradient Background */}
      <div className="absolute left-0 right-0 top-0 h-1/3 bg-gradient-to-b from-teal-200 via-sky-200 to-transparent pointer-events-none z-0" />
      <div className="absolute left-0 right-0 bottom-0 h-1/4 bg-gradient-to-t from-cyan-100 to-transparent pointer-events-none z-0" />

      {/* Navigation */}
      <motion.div
        className="flex justify-between w-full max-w-md mb-6 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-teal-200 text-teal-900 font-semibold px-5 py-2 rounded-md hover:bg-teal-300 transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-teal-200 text-teal-900 font-semibold px-5 py-2 rounded-md hover:bg-teal-300 transition"
        >
          Home
        </button>
      </motion.div>

      {/* Form + Preview */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        {/* Input Side */}
        <motion.div
          className="compact-template bg-white border border-teal-400 rounded-xl shadow-xl p-6"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-bold text-teal-700 mb-4 text-center drop-shadow">
            Compact Template
          </h2>

          <InputField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter document title"
            required
          />
          <InputField
            label="Subtitle"
            name="subtitle"
            value={formData.subtitle}
            onChange={handleChange}
            placeholder="Short description or topic"
          />
          <InputField
            label="Author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Your name"
          />
          <InputField
            label="Date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            placeholder="dd-mm-yyyy"
          />
          <Section
            label="Content"
            name="userContent"
            value={formData.userContent}
            onChange={handleChange}
            placeholder="Write your main content here..."
            required
          />
          <Section
            label="Notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any additional notes or remarks"
          />
          <Section
            label="References"
            name="references"
            value={formData.references}
            onChange={handleChange}
            placeholder="List any sources, links, or materials"
          />
        </motion.div>

        {/* Preview Side */}
        <motion.div
          ref={previewRef}
          className="compact-template bg-white border border-teal-300 rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-bold text-teal-700 mb-2 text-center">
            Live Preview
          </h2>
          <ContentPreview label="Title" content={formData.title} />
          <ContentPreview label="Subtitle" content={formData.subtitle} />
          <ContentPreview label="Author" content={formData.author} />
          <ContentPreview label="Date" content={formData.date} />
          <ContentPreview label="Content" content={formData.userContent} />
          <ContentPreview label="Notes" content={formData.notes} />
          <ContentPreview label="References" content={formData.references} />
        </motion.div>
      </motion.div>

      {/* Actions */}
      <motion.div
        className="flex gap-6 mt-10 z-10"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <button
          onClick={handlePrint}
          className="bg-teal-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-teal-800 transition"
        >
          Print
        </button>
        <button
          onClick={handleDownload}
          className="bg-teal-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-teal-800 transition"
        >
          Download
        </button>
      </motion.div>
    </div>
  );
};

export default CompactTemplate;
