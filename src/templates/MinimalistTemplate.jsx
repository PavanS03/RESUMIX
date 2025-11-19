// ✅ src/components/templates/MinimalistTemplate.jsx
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Reusable Input Field
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-gray-900 font-medium mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
    />
  </div>
);

// Reusable TextArea Field
const TextAreaField = ({ label, name, value, onChange, placeholder }) => (
  <motion.div
    className="mb-4"
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <label className="block text-gray-900 font-medium mb-1">{label}</label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      className="w-full p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
    />
  </motion.div>
);

// Live Preview Display
const PreviewField = ({ label, content }) => (
  <div className="mb-3">
    <h3 className="text-gray-800 font-semibold mb-1">{label}</h3>
    <p className="text-gray-700 whitespace-pre-wrap">
      {content || <em className="text-gray-400">No content yet</em>}
    </p>
  </div>
);

const MinimalistTemplate = () => {
  const navigate = useNavigate();
  const previewRef = useRef();

  const [formData, setFormData] = useState({
    heading: "",
    subheading: "",
    mainText: "",
    remarks: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Print Function
  const handlePrint = () => {
    const printContent = previewRef.current;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Minimalist Resume</title>
          <style>
            body {
              font-family: 'Helvetica Neue', Arial, sans-serif;
              margin: 40px;
              background: #fff;
              color: #222;
            }
            .container {
              max-width: 700px;
              margin: auto;
              border: 1px solid #ddd;
              padding: 24px;
              border-radius: 10px;
              background: #fafafa;
            }
            h1, h2, h3 { color: #111; }
          </style>
        </head>
        <body>
          <div class="container">${printContent.innerHTML}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // ✅ Text Download Function
  const handleDownload = () => {
    const text = `
Minimalist Resume

Heading: ${formData.heading}
Subheading: ${formData.subheading}

Main Content:
${formData.mainText}

Remarks:
${formData.remarks}
    `.trim();

    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Minimalist_Resume.txt";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-8 flex flex-col items-center">
      {/* ===== Navigation ===== */}
      <motion.div
        className="flex justify-between w-full max-w-3xl mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <button
          onClick={() => navigate("/templates")}
          className="bg-green-200 text-green-900 px-5 py-2 rounded-md font-medium hover:bg-green-300 transition"
        >
          ← Back to Templates
        </button>
        <button
          onClick={() => navigate("/home")}
          className="bg-green-200 text-green-900 px-5 py-2 rounded-md font-medium hover:bg-green-300 transition"
        >
          🏠 Home
        </button>
      </motion.div>

      {/* ===== Main Template Section ===== */}
      <motion.div
        className="bg-white shadow-lg rounded-xl max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 p-8 border border-green-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* ✅ Left: Input Form */}
        <motion.div initial={{ x: -30 }} animate={{ x: 0 }} transition={{ duration: 0.4 }}>
          <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
            Minimalist Resume
          </h2>

          <InputField
            label="Heading"
            name="heading"
            value={formData.heading}
            onChange={handleChange}
            placeholder="E.g., Software Developer"
          />
          <InputField
            label="Subheading"
            name="subheading"
            value={formData.subheading}
            onChange={handleChange}
            placeholder="E.g., Passionate about clean code and innovation"
          />
          <TextAreaField
            label="Main Content"
            name="mainText"
            value={formData.mainText}
            onChange={handleChange}
            placeholder="Write your summary, achievements, or career goals..."
          />
          <TextAreaField
            label="Remarks"
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            placeholder="Add final notes or closing statement (optional)"
          />
        </motion.div>

        {/* ✅ Right: Live Preview */}
        <motion.div
          ref={previewRef}
          className="border border-green-200 rounded-lg p-6 bg-green-50 shadow-sm"
          initial={{ x: 30 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl font-semibold text-green-800 mb-6 text-center">
            Live Preview
          </h2>
          <PreviewField label="Heading" content={formData.heading} />
          <PreviewField label="Subheading" content={formData.subheading} />
          <PreviewField label="Main Content" content={formData.mainText} />
          <PreviewField label="Remarks" content={formData.remarks} />
        </motion.div>
      </motion.div>

      {/* ===== Action Buttons ===== */}
      <motion.div
        className="flex gap-6 mt-10"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <button
          onClick={handlePrint}
          className="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
        >
          🖨️ Print
        </button>
        <button
          onClick={handleDownload}
          className="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
        >
          ⬇️ Download
        </button>
      </motion.div>
    </div>
  );
};

export default MinimalistTemplate;
