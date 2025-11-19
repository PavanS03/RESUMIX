import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const PhotoHeaderTemplate = () => {
  const resumeRef = useRef();
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [resumeData, setResumeData] = useState({
    fullName: "",
    title: "",
    email: "",
    phone: "",
    profile: "",
    skills: "",
    experienceRole: "",
    experienceDetails: "",
    education: ""
  });
  const [photo, setPhoto] = useState(null);

  // Load saved data if available
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("resumeData"));
    if (savedData) setResumeData(savedData);
  }, []);

  // Update localStorage whenever resumeData changes
  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  const yieldToUI = (ms = 50) => new Promise((res) => setTimeout(res, ms));

  const handleDownload = async () => {
    if (!resumeRef.current) return;
    setIsGenerating(true);
    try {
      await yieldToUI(75);
      const canvas = await html2canvas(resumeRef.current, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = pdfHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();

      while (heightLeft > 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
      }

      pdf.save("PhotoHeader_Resume.pdf");
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    if (!resumeRef.current) return;
    const printContent = resumeRef.current.outerHTML;
    const newWindow = window.open("", "_blank");

    newWindow.document.write(`
      <html>
        <head>
          <title>Photo Resume</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @media print {
              body * { background: white !important; color: black !important; }
              #resume-container { background: white !important; box-shadow: none !important; }
            }
          </style>
        </head>
        <body>
          <div id="resume-container">${printContent}</div>
        </body>
      </html>
    `);
    newWindow.document.close();
    newWindow.onload = () => {
      setTimeout(() => {
        newWindow.focus();
        newWindow.print();
      }, 500);
    };
  };

  return (
    <div className="bg-gradient-to-br from-green-50 via-white to-green-100 min-h-screen flex flex-col items-center py-10">
      {/* Buttons */}
      <div className="w-full max-w-4xl flex justify-end gap-2 mb-6 px-6">
        <button
          onClick={handleDownload}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow-md transition-all duration-200"
        >
          📥 Download PDF
        </button>
        <button
          onClick={handlePrint}
          className="bg-emerald-400 hover:bg-emerald-500 text-white px-4 py-2 rounded shadow-md transition-all duration-200"
        >
          🖨 Print
        </button>
        <button
          onClick={() => navigate(-1)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow-md transition-all duration-200"
        >
          🔙 Back
        </button>
      </div>

      {/* Resume Section */}
      <div
        ref={resumeRef}
        className="bg-[#F5F0E6] w-full max-w-4xl rounded-lg shadow-2xl overflow-hidden"
      >
        {/* Header with Photo */}
        <header className="flex items-center gap-6 bg-gradient-to-r from-green-400 to-green-600 text-white p-6">
          <div className="w-28 h-28 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
            {photo ? (
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <input
                type="file"
                accept="image/*"
                className="w-full h-full opacity-0 cursor-pointer"
                title="Upload photo"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setPhoto(URL.createObjectURL(file));
                }}
              />
            )}
          </div>
          <div className="flex-1">
            <input
              type="text"
              value={resumeData.fullName}
              placeholder="Full Name"
              className="text-3xl font-bold border-b border-white bg-transparent w-full focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, fullName: e.target.value })}
            />
            <input
              type="text"
              value={resumeData.title}
              placeholder="Job Title"
              className="text-lg border-b border-white bg-transparent mt-2 w-full focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, title: e.target.value })}
            />
            <div className="flex gap-4 mt-2 text-sm">
              <input
                type="email"
                value={resumeData.email}
                placeholder="Email"
                className="border-b border-white bg-transparent w-1/2 focus:outline-none"
                onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
              />
              <input
                type="text"
                value={resumeData.phone}
                placeholder="Phone"
                className="border-b border-white bg-transparent w-1/2 focus:outline-none"
                onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
              />
            </div>
          </div>
        </header>

        {/* Body */}
        <main className="p-6 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">Summary</h2>
            <textarea
              value={resumeData.profile}
              placeholder="Write a short professional summary..."
              className="w-full border border-gray-300 rounded p-2 focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, profile: e.target.value })}
            ></textarea>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">Skills</h2>
            <textarea
              value={resumeData.skills}
              placeholder="Add skills..."
              className="w-full border border-gray-300 rounded p-2 focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })}
            ></textarea>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">Experience</h2>
            <input
              type="text"
              value={resumeData.experienceRole}
              placeholder="Role | Company"
              className="w-full font-semibold border-b border-gray-300 focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, experienceRole: e.target.value })}
            />
            <textarea
              value={resumeData.experienceDetails}
              placeholder="Work details..."
              className="w-full border border-gray-300 rounded p-2 mt-2 focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, experienceDetails: e.target.value })}
            ></textarea>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">Education</h2>
            <input
              type="text"
              value={resumeData.education}
              placeholder="Degree | University"
              className="w-full border-b border-gray-300 focus:outline-none"
              onChange={(e) => setResumeData({ ...resumeData, education: e.target.value })}
            />
          </section>
        </main>
      </div>

      {/* Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white p-4 rounded-lg shadow-md text-black">
            Generating PDF… please wait
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoHeaderTemplate;
