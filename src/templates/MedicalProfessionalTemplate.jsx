import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const MedicalProfessionalTemplate = () => {
  const navigate = useNavigate();
  const templateRef = useRef();

  // === Core fields for a medical professional ===
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    specialization: "",
    hospital: "",
    experience: "",
    certifications: "",
    licenses: "",
    achievements: "",
    contact: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // === Print Resume with color preserved ===
  const handlePrint = () => {
    const printContent = templateRef.current;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>${formData.name || "Medical Professional Resume"}</title>
          <style>
            body {
              font-family: 'Segoe UI', sans-serif;
              background: linear-gradient(135deg, #e9fdf3, #d3f3e1);
              color: #1e3a34;
              margin: 40px;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            .resume-container {
              background-color: #ffffff;
              border: 2px solid #6ee7b7;
              border-radius: 12px;
              padding: 35px;
              box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            }
            h1, h2 {
              color: #047857;
            }
            p {
              line-height: 1.6;
              color: #1f2937;
            }
            .section-title {
              color: #065f46;
              border-bottom: 1px solid #a7f3d0;
              padding-bottom: 4px;
              margin-bottom: 8px;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="resume-container">
            ${printContent.innerHTML}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // === Download Resume as TXT ===
  const handleDownload = () => {
    const text = `
Medical Professional Resume

Name: ${formData.name}
Title: ${formData.title}
Specialization: ${formData.specialization}
Hospital / Organization: ${formData.hospital}

Experience:
${formData.experience}

Certifications:
${formData.certifications}

Licenses:
${formData.licenses}

Achievements:
${formData.achievements}

Contact:
${formData.contact}
    `;
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "MedicalProfessional_Resume.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 relative overflow-hidden">
      {/* Animated emerald background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-100 to-teal-100 animate-pulse pointer-events-none"></div>

      {/* Navigation */}
      <motion.div
        className="flex justify-between w-full max-w-6xl mb-6 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-emerald-200 text-emerald-900 font-semibold px-5 py-2 rounded-md hover:bg-emerald-300 transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-emerald-200 text-emerald-900 font-semibold px-5 py-2 rounded-md hover:bg-emerald-300 transition"
        >
          Home
        </button>
      </motion.div>

      {/* Form + Preview */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Input Form */}
        <motion.div
          className="bg-white border border-emerald-300 rounded-xl shadow-lg p-8 backdrop-blur-sm"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-emerald-800 mb-4 text-center">
            Medical Professional Resume
          </h1>

          <InputField label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
          <InputField label="Professional Title" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Physician, Nurse, Surgeon" />
          <InputField label="Specialization" name="specialization" value={formData.specialization} onChange={handleChange} placeholder="e.g. Pediatrics, Cardiology, General Medicine" />
          <InputField label="Hospital / Organization" name="hospital" value={formData.hospital} onChange={handleChange} placeholder="Enter your workplace" />

          <Section title="Experience" name="experience" value={formData.experience} onChange={handleChange} />
          <Section title="Certifications" name="certifications" value={formData.certifications} onChange={handleChange} />
          <Section title="Licenses" name="licenses" value={formData.licenses} onChange={handleChange} />
          <Section title="Achievements" name="achievements" value={formData.achievements} onChange={handleChange} />
          <Section title="Contact" name="contact" value={formData.contact} onChange={handleChange} />
        </motion.div>

        {/* Live Preview */}
        <motion.div
          ref={templateRef}
          className="bg-white border border-emerald-300 rounded-xl shadow-lg p-8 backdrop-blur-sm"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-emerald-800 mb-4 text-center">
            {formData.name || "Full Name"}
          </h1>
          <h2 className="text-xl font-semibold text-emerald-700 mb-2">
            {formData.title || "Professional Title"}
          </h2>
          <p className="text-gray-700 italic mb-2">
            {formData.specialization || "Specialization not specified"}
          </p>
          <p className="text-gray-700 mb-4">
            {formData.hospital || "Hospital / Organization"}
          </p>

          <ContentPreview title="Experience" content={formData.experience} />
          <ContentPreview title="Certifications" content={formData.certifications} />
          <ContentPreview title="Licenses" content={formData.licenses} />
          <ContentPreview title="Achievements" content={formData.achievements} />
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
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition"
        >
          🖨️ Print
        </button>
        <button
          onClick={handleDownload}
          className="bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-teal-700 transition"
        >
          📄 Download TXT
        </button>
      </motion.div>
    </div>
  );
};

// === Input Component ===
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-emerald-800 font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-2 border border-emerald-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />
  </div>
);

// === Textarea Section ===
const Section = ({ title, name, value, onChange }) => (
  <motion.div
    className="mb-5"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h2 className="text-xl text-emerald-800 font-semibold mb-2">{title}</h2>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={`Write your ${title.toLowerCase()} here...`}
      className="w-full p-3 border border-emerald-300 rounded-md h-24 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400"
    ></textarea>
  </motion.div>
);

// === Preview Section ===
const ContentPreview = ({ title, content }) => (
  <div className="mb-4">
    <h2 className="text-lg font-semibold text-emerald-700 mb-1">{title}:</h2>
    <p className="text-gray-800 whitespace-pre-wrap">{content || "No content yet."}</p>
  </div>
);

export default MedicalProfessionalTemplate;
