import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ClassicalTemplate = () => {
  const navigate = useNavigate();
  const templateRef = useRef();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    preface: "",
    mainContent: "",
    theme: "",
    summary: "",
    reflection: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    const printContent = templateRef.current;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Classical Template</title>
          <style>
            body {
              font-family: 'Times New Roman', serif;
              background: linear-gradient(135deg, #fdf6ec, #f2e2b8);
              color: #222;
              margin: 40px;
            }
            h1, h2 { color: #4a3b25; }
            .classical-template {
              border: 1px solid #d2b48c;
              padding: 20px;
              border-radius: 10px;
              background-color: #faf8f2;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
          </style>
        </head>
        <body>${printContent.innerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleDownload = () => {
    const text = `
Classical Writing Template

Title: ${formData.title}
Author: ${formData.author}
Genre: ${formData.genre}

Preface:
${formData.preface}

Main Content:
${formData.mainContent}

Theme:
${formData.theme}

Summary:
${formData.summary}

Reflection:
${formData.reflection}
    `;
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "Classical_Template.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 relative overflow-hidden">
      {/* Animated Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-amber-200 to-yellow-100 animate-bgFlow pointer-events-none"></div>

      {/* Subtle shimmering overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-30 mix-blend-overlay animate-shimmer pointer-events-none"></div>

      <motion.div
        className="flex justify-between w-full max-w-6xl mb-6 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-amber-200 text-amber-900 font-semibold px-5 py-2 rounded-md hover:bg-amber-300 transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-amber-200 text-amber-900 font-semibold px-5 py-2 rounded-md hover:bg-amber-300 transition"
        >
          Home
        </button>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="classical-template bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 border border-amber-300 rounded-xl shadow-lg p-8 font-serif backdrop-blur-sm animate-templatePulse"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-amber-900 mb-4 text-center drop-shadow-md">
            Classical Writing Template
          </h1>

          <InputField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter document title"
          />
          <InputField
            label="Author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
          />
          <InputField
            label="Genre"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="Enter the literary genre (e.g., poetry, essay, drama)"
          />

          <Section title="Preface" name="preface" value={formData.preface} onChange={handleChange} />
          <Section title="Main Content" name="mainContent" value={formData.mainContent} onChange={handleChange} />
          <Section title="Theme" name="theme" value={formData.theme} onChange={handleChange} />
          <Section title="Summary" name="summary" value={formData.summary} onChange={handleChange} />
          <Section title="Reflection" name="reflection" value={formData.reflection} onChange={handleChange} />
        </motion.div>

        <motion.div
          ref={templateRef}
          className="classical-template bg-gradient-to-tr from-amber-50 via-amber-100 to-yellow-50 border border-amber-300 rounded-xl shadow-lg p-8 font-serif backdrop-blur-sm animate-templatePulse"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-amber-900 mb-4 text-center drop-shadow-md">
            Live Preview
          </h1>

          <h2 className="text-lg font-semibold text-amber-900 mb-2">Title:</h2>
          <p className="mb-3 text-gray-900">{formData.title || "—"}</p>

          <h2 className="text-lg font-semibold text-amber-900 mb-2">Author:</h2>
          <p className="mb-3 text-gray-900">{formData.author || "—"}</p>

          <h2 className="text-lg font-semibold text-amber-900 mb-2">Genre:</h2>
          <p className="mb-3 text-gray-900">{formData.genre || "—"}</p>

          <ContentPreview title="Preface" content={formData.preface} />
          <ContentPreview title="Main Content" content={formData.mainContent} />
          <ContentPreview title="Theme" content={formData.theme} />
          <ContentPreview title="Summary" content={formData.summary} />
          <ContentPreview title="Reflection" content={formData.reflection} />
        </motion.div>
      </motion.div>

      <motion.div
        className="flex gap-6 mt-10 z-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={handlePrint}
          className="bg-amber-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-800 transition"
        >
          Print
        </button>
        <button
          onClick={handleDownload}
          className="bg-amber-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-800 transition"
        >
          Download
        </button>
      </motion.div>
    </div>
  );
};

// Input field component
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-amber-900 font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-2 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
    />
  </div>
);

// Text area input section
const Section = ({ title, name, value, onChange }) => (
  <motion.div
    className="mb-5"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h2 className="text-xl text-amber-900 font-semibold mb-2">{title}</h2>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Write your ${title.toLowerCase()} here...`}
      className="w-full p-3 border border-amber-300 rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-amber-400"
    ></textarea>
  </motion.div>
);

// Live text preview
const ContentPreview = ({ title, content }) => (
  <div className="mb-4">
    <h2 className="text-lg font-semibold text-amber-900 mb-1">{title}:</h2>
    <p className="text-gray-900 whitespace-pre-wrap">{content || "No content yet."}</p>
  </div>
);

export default ClassicalTemplate;
