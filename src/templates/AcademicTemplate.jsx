import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const AcademicTemplate = () => {
  const navigate = useNavigate();
  const templateRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    department: "",
    institution: "",
    education: "",
    skills: "",
    projects: "",
    achievements: "",
    contact: "",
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
          <title>Academic Template</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background: linear-gradient(135deg, #e6f7ff, #cce7f5);
              color: #222;
              margin: 40px;
            }
            h1, h2 { color: #1e6091; }
            .academic-template {
              border: 1px solid #92c9e8;
              padding: 20px;
              border-radius: 10px;
              background-color: #f7fbfd;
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
Academic Resume Template

Student Name: ${formData.name}
Program / Department: ${formData.department}
Institution: ${formData.institution}

Education:
${formData.education}

Skills:
${formData.skills}

Projects:
${formData.projects}

Achievements:
${formData.achievements}

Contact:
${formData.contact}
    `;
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "Academic_Template.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-teal-100 to-sky-200 animate-bgFlow pointer-events-none"></div>

      {/* Shimmer effect overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/fabric-of-squares.png')] opacity-20 mix-blend-overlay animate-shimmer pointer-events-none"></div>

      <motion.div
        className="flex justify-between w-full max-w-6xl mb-6 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-blue-200 text-blue-800 font-semibold px-5 py-2 rounded-md hover:bg-blue-300 transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-blue-200 text-blue-800 font-semibold px-5 py-2 rounded-md hover:bg-blue-300 transition"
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
          className="academic-template bg-gradient-to-br from-blue-50 via-teal-50 to-sky-100 border border-blue-300 rounded-xl shadow-lg p-8 font-sans backdrop-blur-sm animate-panelGlow"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-blue-800 mb-4 text-center drop-shadow-md">
            Academic Resume Template
          </h1>

          <InputField
            label="Student Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          <InputField
            label="Program / Department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter your department"
          />
          <InputField
            label="Institution"
            name="institution"
            value={formData.institution}
            onChange={handleChange}
            placeholder="Enter your institution name"
          />

          <Section title="Education" name="education" value={formData.education} onChange={handleChange} />
          <Section title="Skills" name="skills" value={formData.skills} onChange={handleChange} />
          <Section title="Projects" name="projects" value={formData.projects} onChange={handleChange} />
          <Section title="Achievements" name="achievements" value={formData.achievements} onChange={handleChange} />
          <Section title="Contact" name="contact" value={formData.contact} onChange={handleChange} />
        </motion.div>

        <motion.div
          ref={templateRef}
          className="academic-template bg-gradient-to-tr from-blue-50 via-sky-100 to-teal-50 border border-blue-300 rounded-xl shadow-lg p-8 font-sans backdrop-blur-sm animate-panelGlow"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-blue-800 mb-4 text-center drop-shadow-md">
            Live Preview
          </h1>

          <h2 className="text-lg font-semibold text-blue-700 mb-2">Student Name:</h2>
          <p className="mb-3 text-gray-800">{formData.name || "—"}</p>

          <h2 className="text-lg font-semibold text-blue-700 mb-2">Program / Department:</h2>
          <p className="mb-3 text-gray-800">{formData.department || "—"}</p>

          <h2 className="text-lg font-semibold text-blue-700 mb-2">Institution:</h2>
          <p className="mb-3 text-gray-800">{formData.institution || "—"}</p>

          <ContentPreview title="Education" content={formData.education} />
          <ContentPreview title="Skills" content={formData.skills} />
          <ContentPreview title="Projects" content={formData.projects} />
          <ContentPreview title="Achievements" content={formData.achievements} />
          <ContentPreview title="Contact" content={formData.contact} />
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
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Print
        </button>
        <button
          onClick={handleDownload}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Download
        </button>
      </motion.div>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-blue-800 font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
);

const Section = ({ title, name, value, onChange }) => (
  <motion.div
    className="mb-5"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h2 className="text-xl text-blue-800 font-semibold mb-2">{title}</h2>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Write your ${title.toLowerCase()} here...`}
      className="w-full p-3 border border-blue-300 rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
    ></textarea>
  </motion.div>
);

const ContentPreview = ({ title, content }) => (
  <div className="mb-4">
    <h2 className="text-lg font-semibold text-blue-700 mb-1">{title}:</h2>
    <p className="text-gray-800 whitespace-pre-wrap">{content || "No content yet."}</p>
  </div>
);

export default AcademicTemplate;
