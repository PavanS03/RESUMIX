// src/pages/ResumeBuilder.jsx
import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";

// Import your templates
import WebDevNormal from "../resumeTemplates/webdeveloper/WebDevNormal";
import WebDevPhoto from "../resumeTemplates/webdeveloper/WebDevPhoto";
import DataScientistNormal from "../resumeTemplates/datascientist/DataScientistNormal";
import DataScientistPhoto from "../resumeTemplates/datascientist/DataScientistPhoto";
import GraphicDesignerNormal from "../resumeTemplates/graphicdesigner/GraphicDesignerNormal";
import GraphicDesignerPhoto from "../resumeTemplates/graphicdesigner/GraphicDesignerPhoto";
import SoftwareEngineerNormal from "../resumeTemplates/softwareengineer/SoftwareEngineerNormal";
import SoftwareEngineerPhoto from "../resumeTemplates/softwareengineer/SoftwareEngineerPhoto";
import BusinessAnalystNormal from "../resumeTemplates/businessanalyst/BusinessAnalystNormal";
import BusinessAnalystPhoto from "../resumeTemplates/businessanalyst/BusinessAnalystPhoto";

// Template Mapper
const templateMapper = {
  "Web Developer": { normal: WebDevNormal, photo: WebDevPhoto },
  "Data Scientist": { normal: DataScientistNormal, photo: DataScientistPhoto },
  "Graphic Designer": {
    normal: GraphicDesignerNormal,
    photo: GraphicDesignerPhoto,
  },
  "Software Engineer": {
    normal: SoftwareEngineerNormal,
    photo: SoftwareEngineerPhoto,
  },
  "Business Analyst": {
    normal: BusinessAnalystNormal,
    photo: BusinessAnalystPhoto,
  },
};

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [SelectedTemplate, setSelectedTemplate] = useState(null);
  const [domain, setDomain] = useState("");
  const [experience, setExperience] = useState("");
  const [templateType, setTemplateType] = useState("");
  const [photoURL, setPhotoURL] = useState(null);
  const previewRef = useRef(null); // capture target

  // load stored selections
  useEffect(() => {
    const storedDomain = localStorage.getItem("selectedDomain");
    const storedExperience = localStorage.getItem("selectedExperience");
    const storedTemplate = localStorage.getItem("selectedTemplateType");
    const storedPhoto = localStorage.getItem("userPhoto");

    if (!storedDomain || !storedExperience || !storedTemplate) {
      navigate("/");
      return;
    }

    setDomain(storedDomain);
    setExperience(storedExperience);
    setTemplateType(storedTemplate);
    if (storedPhoto) setPhotoURL(storedPhoto);

    const TemplateComponent = templateMapper[storedDomain]?.[storedTemplate];
    setSelectedTemplate(() => TemplateComponent);
  }, [navigate]);

  // helper: convert dataURL -> Blob
  const dataURLtoBlob = (dataurl) => {
    const arr = dataurl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  };

  // capture only previewRef (A4 frame)
  const capturePreview = async () => {
    if (!previewRef.current) return null;
    // temporarily show full-quality (avoid animations interfering)
    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      // allowTaint: true // rarely needed; keep commented
    });
    return canvas.toDataURL("image/png");
  };

  // Download PDF (accurately scaled)
  const handleDownloadPDF = async () => {
    const imgData = await capturePreview();
    if (!imgData) return;

    try {
      const pdf = new jsPDF("p", "mm", "a4");
      // wait for image to load so we can calculate height properly
      const img = new Image();
      img.src = imgData;
      img.onload = () => {
        const pageWidth = pdf.internal.pageSize.getWidth(); // 210
        const pageHeight = pdf.internal.pageSize.getHeight(); // 297
        // scale image to page width keeping aspect ratio
        const imgWidth = pageWidth;
        const imgHeight = (img.height * imgWidth) / img.width;
        // if imgHeight > pageHeight, scale down to pageHeight
        const finalHeight = imgHeight > pageHeight ? pageHeight : imgHeight;
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, finalHeight);
        const filename = `${domain ? domain.replace(/\s+/g, "_") : "Resume"}_Resume.pdf`;
        pdf.save(filename);
      };
    } catch (err) {
      console.error("PDF export error:", err);
      alert("Failed to create PDF. Try the Image download option.");
    }
  };

  // Download as PNG (converts dataURL->blob and uses file-saver)
  const handleDownloadImage = async () => {
    const imgData = await capturePreview();
    if (!imgData) return;
    try {
      const blob = dataURLtoBlob(imgData);
      const filename = `${domain ? domain.replace(/\s+/g, "_") : "Resume"}_Resume.png`;
      saveAs(blob, filename);
    } catch (err) {
      console.error("Image download error:", err);
      alert("Failed to download image.");
    }
  };

  // Print only preview
  const handlePrint = () => {
    if (!previewRef.current) return;
    const previewHtml = previewRef.current.outerHTML;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>${domain || "Resume"}</title>
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <style>
            html,body { margin:0; padding:0; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .preview-wrapper { width: 794px; height: 1123px; margin: 12mm auto; box-shadow: none; }
            img.profile-photo { width: 132px !important; height: 170px !important; border-radius: 8px !important; object-fit: cover !important; border:2px solid #fff !important; box-shadow: 0 0 5px rgba(0,0,0,0.2); position: absolute; top: 20px; right: 30px; }
            /* ensure fonts and basic reset */
            body, .preview-wrapper { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; color: #111827; }
          </style>
        </head>
        <body>
          <div class="preview-wrapper">${previewHtml}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 600);
  };

  if (!SelectedTemplate) {
    return (
      <div className="h-screen flex items-center justify-center bg-green-50 text-green-800 font-semibold">
        Loading your resume...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 flex flex-col items-center py-8 relative overflow-hidden">
      {/* background blobs */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-green-300 rounded-full blur-3xl opacity-30"
        animate={{ scale: [1, 1.08, 1], opacity: [0.28, 0.6, 0.28] }}
        transition={{ repeat: Infinity, duration: 9 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-56 h-56 bg-emerald-400 rounded-full blur-3xl opacity-25"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.2, 0.45, 0.2] }}
        transition={{ repeat: Infinity, duration: 11 }}
      />

      {/* header */}
      <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10 text-center mb-6">
        <h1 className="text-3xl font-bold text-emerald-800">Resume Builder</h1>
        <p className="text-gray-700 mt-2">
          Domain: <span className="font-semibold text-emerald-700">{domain}</span> • Experience: <span className="font-semibold text-green-700">{experience}</span> • Template: <span className="font-semibold text-teal-700">{templateType === "photo" ? "Photo Layout" : "Normal Layout"}</span>
        </p>
      </motion.div>

      {/* === A4 preview wrapper: fixed physical size === */}
      <motion.div
        ref={previewRef}
        id="resumeLivePreview"
        className="mx-auto bg-white overflow-hidden shadow-2xl border border-green-200 rounded-2xl relative z-10"
        style={{
          width: "794px", // A4 width at approx 96dpi
          height: "1123px", // A4 height
          padding: "24px",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        {/* embed photo (absolute top-right) */}
        {photoURL && (
          <img
            src={photoURL}
            alt="User"
            className="profile-photo"
            style={{
              width: "132px",
              height: "170px",
              borderRadius: "8px",
              objectFit: "cover",
              border: "2px solid #fff",
              boxShadow: "0 0 5px rgba(0,0,0,0.25)",
              position: "absolute",
              top: "24px",
              right: "24px",
            }}
          />
        )}

        {/* inner content container that templates should use (ensures consistent padding/layout) */}
        <div className="w-full h-full box-border" style={{ paddingRight: photoURL ? "170px" : "0" }}>
          {/* Selected template renders inside here. Ensure templates use w-full h-full and internal spacing */}
          <SelectedTemplate />
        </div>
      </motion.div>

      {/* action buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <motion.button whileHover={{ scale: 1.05 }} onClick={() => navigate("/select-template")} className="px-6 py-2 bg-emerald-200 text-emerald-800 rounded-md font-semibold hover:bg-emerald-300 transition">
          ← Back
        </motion.button>

        <motion.button whileHover={{ scale: 1.05 }} onClick={handleDownloadPDF} className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-md font-semibold hover:shadow-lg transition">
          📄 Download as PDF
        </motion.button>

        <motion.button whileHover={{ scale: 1.05 }} onClick={handleDownloadImage} className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-md font-semibold hover:shadow-lg transition">
          🖼️ Download as Image
        </motion.button>

        <motion.button whileHover={{ scale: 1.05 }} onClick={handlePrint} className="px-6 py-2 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-md font-semibold hover:shadow-lg transition">
          🖨️ Print Resume
        </motion.button>
      </div>

      {/* responsive scaling for small screens */}
      <style>{`
        @media (max-width: 1200px) {
          #resumeLivePreview { transform: scale(0.85); transform-origin: top center; margin-top: 10px; }
        }
        @media (max-width: 900px) {
          #resumeLivePreview { transform: scale(0.65); transform-origin: top center; margin-top: 10px; }
        }
      `}</style>

      <footer className="mt-10 text-gray-600 text-sm text-center relative z-10">© 2025 RESUMIX | Resume Builder</footer>
    </div>
  );
};

export default ResumeBuilder;
