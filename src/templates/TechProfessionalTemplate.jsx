import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const TechProfessionalTemplate = () => {
  const navigate = useNavigate();
  const templateRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    experience: "",
    skills: "",
    tools: "",
    projects: "",
    contact: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Print resume with light blue theme
  const handlePrint = () => {
    const content = `
      <div class="resume-container">
        <h1>${formData.name || "Your Name"}</h1>
        <h2>${formData.title || "Professional Title"}</h2>

        <div class="section">
          <h3>Experience</h3>
          <p>${formData.experience || "No experience added yet."}</p>
        </div>

        <div class="section">
          <h3>Skills</h3>
          <p>${formData.skills || "No skills added yet."}</p>
        </div>

        <div class="section">
          <h3>Tools & Technologies</h3>
          <p>${formData.tools || "No tools added yet."}</p>
        </div>

        <div class="section">
          <h3>Projects</h3>
          <p>${formData.projects || "No projects added yet."}</p>
        </div>

        <div class="section">
          <h3>Contact</h3>
          <p>${formData.contact || "No contact info provided."}</p>
        </div>
      </div>
    `;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>${formData.name || "Tech Professional Resume"}</title>
          <style>
            @page { size: A4; margin: 25mm; }
            body {
              font-family: 'Poppins', sans-serif;
              background: #f7fbff;
              color: #0a0a0a;
              margin: 0;
              padding: 40px;
            }
            .resume-container {
              background: #ffffff;
              border: 2px solid #0077b6;
              border-radius: 12px;
              padding: 40px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
            h1 {
              color: #0077b6;
              font-size: 2.2em;
              margin-bottom: 5px;
            }
            h2 {
              color: #0096c7;
              font-size: 1.4em;
              margin-bottom: 20px;
            }
            h3 {
              color: #0077b6;
              margin-top: 25px;
              margin-bottom: 10px;
              border-bottom: 2px solid #90e0ef;
              padding-bottom: 5px;
            }
            p {
              color: #333;
              line-height: 1.6;
              white-space: pre-wrap;
            }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // ✅ Download as text
  const handleDownload = () => {
    const text = `
Tech Professional Resume

Name: ${formData.name}
Title: ${formData.title}

Experience:
${formData.experience}

Skills:
${formData.skills}

Tools & Technologies:
${formData.tools}

Projects:
${formData.projects}

Contact:
${formData.contact}
    `.trim();

    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "TechProfessional_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-8 bg-gradient-to-br from-[#e3f2fd] via-[#f1faff] to-[#ffffff] text-gray-800 relative overflow-hidden">
      {/* Header Buttons */}
      <motion.div
        className="flex justify-between w-full max-w-6xl mb-8 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-[#caf0f8] border border-[#0077b6] text-[#0077b6] px-5 py-2 rounded-md font-semibold hover:bg-[#ade8f4] transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-[#caf0f8] border border-[#0077b6] text-[#0077b6] px-5 py-2 rounded-md font-semibold hover:bg-[#ade8f4] transition"
        >
          Home
        </button>
      </motion.div>

      {/* Main Section */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Input Form */}
        <motion.div
          className="bg-white border border-[#90e0ef] rounded-xl shadow-md p-8"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-[#0077b6] mb-6 text-center">
            Tech Professional Template
          </h1>

          <InputField label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
          <InputField label="Professional Title" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Software Engineer" />

          <Section title="Experience" name="experience" value={formData.experience} onChange={handleChange} />
          <Section title="Skills" name="skills" value={formData.skills} onChange={handleChange} />
          <Section title="Tools & Technologies" name="tools" value={formData.tools} onChange={handleChange} />
          <Section title="Projects" name="projects" value={formData.projects} onChange={handleChange} />
          <Section title="Contact" name="contact" value={formData.contact} onChange={handleChange} />
        </motion.div>

        {/* Live Preview */}
        <motion.div
          ref={templateRef}
          className="bg-[#f8fdff] border border-[#90e0ef] rounded-xl shadow-md p-8"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-[#0077b6] mb-6 text-center">
            Live Preview
          </h2>

          <PreviewField label="Name" content={formData.name} />
          <PreviewField label="Title" content={formData.title} />
          <PreviewField label="Experience" content={formData.experience} />
          <PreviewField label="Skills" content={formData.skills} />
          <PreviewField label="Tools & Technologies" content={formData.tools} />
          <PreviewField label="Projects" content={formData.projects} />
          <PreviewField label="Contact" content={formData.contact} />
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="flex gap-6 mt-10 z-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={handlePrint}
          className="bg-gradient-to-r from-[#90e0ef] to-[#0077b6] text-white px-8 py-3 rounded-lg font-semibold hover:from-[#ade8f4] hover:to-[#0096c7] transition"
        >
          Print Resume
        </button>
        <button
          onClick={handleDownload}
          className="bg-gradient-to-r from-[#90e0ef] to-[#0077b6] text-white px-8 py-3 rounded-lg font-semibold hover:from-[#ade8f4] hover:to-[#0096c7] transition"
        >
          Download Text
        </button>
      </motion.div>
    </div>
  );
};

// ✅ Reusable Components
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-[#0077b6] font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-2 bg-[#f1faff] text-gray-800 border border-[#90e0ef] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0096c7]"
    />
  </div>
);

const Section = ({ title, name, value, onChange }) => (
  <div className="mb-5">
    <h2 className="text-lg text-[#0077b6] font-semibold mb-2">{title}</h2>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Write your ${title.toLowerCase()} here...`}
      className="w-full p-3 bg-[#f1faff] text-gray-800 border border-[#90e0ef] rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-[#0096c7]"
    ></textarea>
  </div>
);

const PreviewField = ({ label, content }) => (
  <div className="mb-4">
    <h3 className="text-lg text-[#0077b6] font-semibold mb-1">{label}:</h3>
    <p className="text-gray-700 whitespace-pre-wrap">
      {content || <em>No content yet.</em>}
    </p>
  </div>
);

export default TechProfessionalTemplate;
