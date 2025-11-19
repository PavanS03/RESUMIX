import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const EntryLevelTemplate = () => {
  const navigate = useNavigate();
  const templateRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    course: "",
    institution: "",
    careerObjective: "",
    education: "",
    skills: "",
    projects: "",
    internships: "",
    achievements: "",
    hobbies: "",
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
          <title>Entry Level Template</title>
          <style>
            body {
              font-family: 'Poppins', sans-serif;
              background: linear-gradient(135deg, #f9f9ff, #e7eeff);
              color: #222;
              margin: 40px;
            }
            h1, h2 { color: #3b5cff; }
            .entry-template {
              border: 1px solid #a9baff;
              padding: 20px;
              border-radius: 10px;
              background-color: #fff;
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
Entry Level Resume Template

Name: ${formData.name}
Course: ${formData.course}
Institution: ${formData.institution}

Career Objective:
${formData.careerObjective}

Education:
${formData.education}

Skills:
${formData.skills}

Projects:
${formData.projects}

Internships:
${formData.internships}

Achievements:
${formData.achievements}

Hobbies:
${formData.hobbies}

Contact:
${formData.contact}
    `;
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "EntryLevel_Template.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-blue-100 to-sky-50 animate-bgFlow pointer-events-none"></div>

      {/* Decorative texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-noise.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>

      <motion.div
        className="flex justify-between w-full max-w-6xl mb-6 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-indigo-200 text-indigo-900 font-semibold px-5 py-2 rounded-md hover:bg-indigo-300 transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-indigo-200 text-indigo-900 font-semibold px-5 py-2 rounded-md hover:bg-indigo-300 transition"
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
        {/* Input Panel */}
        <motion.div
          className="entry-template bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-100 border border-indigo-300 rounded-xl shadow-lg p-8 backdrop-blur-sm animate-panelGlow"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-indigo-800 mb-4 text-center drop-shadow-md">
            Entry Level Resume Template
          </h1>

          <InputField label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" />
          <InputField label="Course / Major" name="course" value={formData.course} onChange={handleChange} placeholder="Enter your course or stream" />
          <InputField label="Institution" name="institution" value={formData.institution} onChange={handleChange} placeholder="Enter your institution" />

          <Section title="Career Objective" name="careerObjective" value={formData.careerObjective} onChange={handleChange} />
          <Section title="Education" name="education" value={formData.education} onChange={handleChange} />
          <Section title="Skills" name="skills" value={formData.skills} onChange={handleChange} />
          <Section title="Projects" name="projects" value={formData.projects} onChange={handleChange} />
          <Section title="Internships" name="internships" value={formData.internships} onChange={handleChange} />
          <Section title="Achievements" name="achievements" value={formData.achievements} onChange={handleChange} />
          <Section title="Hobbies" name="hobbies" value={formData.hobbies} onChange={handleChange} />
          <Section title="Contact" name="contact" value={formData.contact} onChange={handleChange} />
        </motion.div>

        {/* Preview Panel */}
        <motion.div
          ref={templateRef}
          className="entry-template bg-gradient-to-tr from-sky-50 via-indigo-100 to-blue-50 border border-indigo-300 rounded-xl shadow-lg p-8 backdrop-blur-sm animate-panelGlow"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-indigo-800 mb-4 text-center drop-shadow-md">
            Live Preview
          </h1>

          <h2 className="text-lg font-semibold text-indigo-700 mb-2">Name:</h2>
          <p className="mb-3 text-gray-800">{formData.name || "—"}</p>

          <h2 className="text-lg font-semibold text-indigo-700 mb-2">Course / Major:</h2>
          <p className="mb-3 text-gray-800">{formData.course || "—"}</p>

          <h2 className="text-lg font-semibold text-indigo-700 mb-2">Institution:</h2>
          <p className="mb-3 text-gray-800">{formData.institution || "—"}</p>

          <ContentPreview title="Career Objective" content={formData.careerObjective} />
          <ContentPreview title="Education" content={formData.education} />
          <ContentPreview title="Skills" content={formData.skills} />
          <ContentPreview title="Projects" content={formData.projects} />
          <ContentPreview title="Internships" content={formData.internships} />
          <ContentPreview title="Achievements" content={formData.achievements} />
          <ContentPreview title="Hobbies" content={formData.hobbies} />
          <ContentPreview title="Contact" content={formData.contact} />
        </motion.div>
      </motion.div>

      {/* Buttons */}
      <motion.div
        className="flex gap-6 mt-10 z-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={handlePrint}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Print
        </button>
        <button
          onClick={handleDownload}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Download
        </button>
      </motion.div>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-indigo-800 font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-2 border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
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
    <h2 className="text-xl text-indigo-800 font-semibold mb-2">{title}</h2>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Write your ${title.toLowerCase()} here...`}
      className="w-full p-3 border border-indigo-300 rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
    ></textarea>
  </motion.div>
);

const ContentPreview = ({ title, content }) => (
  <div className="mb-4">
    <h2 className="text-lg font-semibold text-indigo-700 mb-1">{title}:</h2>
    <p className="text-gray-800 whitespace-pre-wrap">{content || "No content yet."}</p>
  </div>
);

export default EntryLevelTemplate;
