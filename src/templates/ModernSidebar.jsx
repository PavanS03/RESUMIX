// ✅ src/components/templates/ModernSidebarTemplate.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// ===== Sidebar Component =====
const Sidebar = ({ isOpen, setIsOpen, navigate }) => (
  <motion.aside
    initial={{ width: 0, opacity: 0 }}
    animate={{ width: isOpen ? 240 : 0, opacity: isOpen ? 1 : 0 }}
    transition={{ duration: 0.3 }}
    className="fixed top-0 left-0 bottom-0 bg-amber-900 text-amber-50 shadow-xl z-30 overflow-hidden"
    style={{ minWidth: isOpen ? 240 : 0 }}
  >
    <div className="flex flex-col h-full p-6 space-y-6">
      <button
        onClick={() => setIsOpen(false)}
        className="self-end text-amber-200 hover:text-white mb-2"
        aria-label="Close sidebar"
      >
        ✕
      </button>
      <nav className="flex flex-col space-y-4 mt-2">
        <button
          onClick={() => navigate("/templates")}
          className="text-amber-100 hover:bg-amber-700 rounded px-3 py-2 text-left transition"
        >
          🧩 Templates Page
        </button>
        <button
          onClick={() => navigate("/home")}
          className="text-amber-100 hover:bg-amber-700 rounded px-3 py-2 text-left transition"
        >
          🏠 Home Page
        </button>
      </nav>
    </div>
  </motion.aside>
);

// ===== Reusable Input Components =====
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-gray-800 font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white"
    />
  </div>
);

const TextAreaField = ({ label, name, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-gray-800 font-semibold mb-1">{label}</label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      className="w-full border border-gray-300 rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white"
    />
  </div>
);

const PreviewField = ({ label, content }) => (
  <div className="mb-4">
    <h3 className="font-semibold text-gray-900 mb-1">{label}:</h3>
    <p className="text-gray-700 whitespace-pre-wrap">
      {content || <i className="text-gray-400">No content yet</i>}
    </p>
  </div>
);

// ===== Main Template Component =====
const ModernSidebarTemplate = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const previewRef = useRef();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ===== Print Function =====
  const handlePrint = () => {
    const printContent = previewRef.current;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Modern Sidebar Resume</title>
          <style>
            body {
              font-family: 'Poppins', sans-serif;
              margin: 40px;
              background: #fdfaf5;
              color: #1c1917;
            }
            .container {
              border: 2px solid #d97706;
              padding: 24px;
              border-radius: 10px;
              max-width: 800px;
              margin: auto;
              background: white;
              box-shadow: 0 4px 15px rgba(217, 119, 6, 0.3);
            }
            h1, h2, h3 { color: #92400e; }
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

  // ===== Download Function =====
  const handleDownload = () => {
    const text = `
Modern Sidebar Resume

Title: ${formData.title}

Description:
${formData.description}

Notes:
${formData.notes}
    `.trim();

    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Modern_Sidebar_Resume.txt";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-100">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} navigate={navigate} />

      {/* Main Content */}
      <div className="flex flex-col flex-1 ml-60 p-8 transition-all duration-300">
        {/* ===== Header ===== */}
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-amber-700 hover:text-amber-900 focus:outline-none font-medium"
          >
            {sidebarOpen ? "☰ Hide Sidebar" : "☰ Show Sidebar"}
          </button>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/templates")}
              className="bg-amber-300 text-amber-900 px-4 py-2 rounded-md hover:bg-amber-400 transition font-medium"
            >
              Back to Templates
            </button>
            <button
              onClick={() => navigate("/home")}
              className="bg-amber-300 text-amber-900 px-4 py-2 rounded-md hover:bg-amber-400 transition font-medium"
            >
              Home
            </button>
          </div>
        </header>

        {/* ===== Main Body ===== */}
        <main className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Section: Input Form */}
          <section>
            <h1 className="text-3xl font-bold text-amber-800 mb-6">
              Modern Sidebar Resume
            </h1>
            <InputField
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="E.g., Product Designer"
            />
            <TextAreaField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your key achievements or summary"
            />
            <TextAreaField
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any additional comments"
            />

            <div className="flex gap-4 mt-6">
              <button
                onClick={handlePrint}
                className="bg-amber-700 text-white px-6 py-2 rounded hover:bg-amber-800 transition"
              >
                🖨️ Print
              </button>
              <button
                onClick={handleDownload}
                className="bg-amber-700 text-white px-6 py-2 rounded hover:bg-amber-800 transition"
              >
                ⬇️ Download
              </button>
            </div>
          </section>

          {/* Right Section: Live Preview */}
          <section
            ref={previewRef}
            className="bg-white border border-amber-300 rounded-lg shadow p-6"
          >
            <h2 className="text-2xl font-semibold text-amber-800 mb-4">
              Live Preview
            </h2>
            <PreviewField label="Title" content={formData.title} />
            <PreviewField label="Description" content={formData.description} />
            <PreviewField label="Notes" content={formData.notes} />
          </section>
        </main>
      </div>
    </div>
  );
};

export default ModernSidebarTemplate;
