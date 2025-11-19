// ✅ src/components/ATSResumeChecker.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useNavigate } from "react-router-dom";

const ATSResumeChecker = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [atsData, setAtsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // File input handler
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setAtsData(null);
  };

  // Analyze resume function
  const analyzeResume = async () => {
    if (!file || !jobDescription.trim()) {
      alert("⚠️ Please upload a resume and enter a job description!");
      return;
    }

    setLoading(true);
    setAtsData(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const response = await fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Server error");

      setAtsData(data);
    } catch (error) {
      console.error("❌ Error:", error);
      alert("⚠️ Backend not reachable. Make sure Flask is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  // Reset handler
  const handleReset = () => {
    setFile(null);
    setJobDescription("");
    setAtsData(null);
    setLoading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const COLORS = ["#16a34a", "#e5e7eb"];
  const pieData =
    atsData?.ats_score !== undefined
      ? [
          { name: "Matched", value: atsData.ats_score },
          { name: "Remaining", value: 100 - atsData.ats_score },
        ]
      : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex flex-col items-center justify-center p-8 text-gray-900">
      <motion.div
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-green-300 p-10 relative overflow-hidden backdrop-blur-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.01 }}
      >
        {/* Back Button */}
        <motion.button
          onClick={() => navigate("/home")}
          className="absolute top-6 left-6 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold shadow hover:bg-green-200 transition-all duration-300 flex items-center gap-2"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back
        </motion.button>

        <motion.h1
          className="text-4xl font-extrabold text-green-700 text-center mb-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          🌿 Smart ATS Resume Analyzer
        </motion.h1>

        <p className="text-center text-gray-600 mb-8">
          Upload your resume and paste a job description to check your ATS score
          and get personalized feedback.
        </p>

        {/* File Upload */}
        <motion.div
          className="flex flex-col items-center gap-4 border-2 border-dashed border-green-400 rounded-2xl p-6 bg-green-50 mb-6 hover:shadow-xl hover:border-green-500 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="cursor-pointer text-gray-800"
          />
          {file && <p className="text-sm text-gray-700">📄 {file.name}</p>}
        </motion.div>

        {/* Job Description */}
        <textarea
          className="w-full border border-green-300 rounded-xl p-4 mb-6 focus:ring-2 focus:ring-green-500 outline-none transition-all duration-300"
          rows="5"
          placeholder="💼 Paste your target job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        ></textarea>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <motion.button
            onClick={analyzeResume}
            disabled={loading}
            className={`px-8 py-3 rounded-xl text-white font-bold shadow-lg ${
              loading
                ? "bg-green-300 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            } transition-all`}
            whileHover={{ scale: 1.05 }}
          >
            {loading ? "⏳ Analyzing..." : "🚀 Run ATS Check"}
          </motion.button>

          <motion.button
            onClick={handleReset}
            className="px-8 py-3 bg-gray-300 text-gray-800 rounded-xl font-semibold hover:bg-gray-400 shadow-md transition-all"
            whileHover={{ scale: 1.05 }}
          >
            🔄 Reset
          </motion.button>
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {atsData && (
            <motion.div
              className="bg-gradient-to-br from-white via-green-50 to-green-100 border border-green-300 rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
                🧩 ATS Evaluation Result
              </h2>

              {/* Pie Chart */}
              <div className="flex justify-center mb-6">
                <ResponsiveContainer width="80%" height={220}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={3}
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* ATS Score */}
              <p className="text-center text-xl font-bold text-green-700 mb-4">
                ✅ ATS Score:{" "}
                <span className="text-2xl">{atsData.ats_score}%</span>
              </p>

              {/* Domain */}
              <p className="text-center text-gray-600 mb-6 italic">
                📂 Detected Domain:{" "}
                <span className="font-semibold text-green-700">
                  {atsData.domain}
                </span>
              </p>

              {/* Matched Skills */}
              {atsData.matched_keywords?.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-green-700 mb-2">
                    ✅ Matched Skills:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {atsData.matched_keywords.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm shadow-sm hover:scale-105 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing Skills */}
              {atsData.missing_skills?.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-red-700 mb-2">
                    ❌ Missing (Required) Skills:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {atsData.missing_skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm shadow-sm hover:scale-105 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {atsData.suggestions?.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-blue-700 mb-2">
                    💡 Suggestions:
                  </h3>
                  <ul className="list-disc ml-6 text-gray-700 space-y-1">
                    {atsData.suggestions.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ATSResumeChecker;
