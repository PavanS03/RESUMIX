import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ResumeForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // ✅ Load selected template from localStorage
  useEffect(() => {
    const template = JSON.parse(localStorage.getItem("selectedTemplate"));
    if (template) {
      setSelectedTemplate(template);
    } else {
      navigate("/templates");
    }
  }, [navigate]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!emailPattern.test(formData.email))
      newErrors.email = "Invalid email format";
    const phonePattern = /^[0-9]{10}$/;
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!phonePattern.test(formData.phone))
      newErrors.phone = "Phone must be 10 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const resumeData = {
      ...formData,
      template: selectedTemplate,
      createdAt: new Date().toISOString(),
    };

    // ✅ Save current resume data for the builder page
    localStorage.setItem("resumeData", JSON.stringify(resumeData));

    // ✅ Save this user into registeredUsers (for Admin Dashboard)
    const existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    const isAlreadyRegistered = existingUsers.some(
      (user) => user.email === formData.email
    );

    if (!isAlreadyRegistered) {
      existingUsers.push({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        template: selectedTemplate?.name || "Not Selected",
        createdAt: resumeData.createdAt,
      });
      localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));
    }

    // ✅ Update template usage stats
    const templateUsage = JSON.parse(localStorage.getItem("templateUsage")) || {};
    const templateName = selectedTemplate?.name || "Unknown";
    templateUsage[templateName] = (templateUsage[templateName] || 0) + 1;
    localStorage.setItem("templateUsage", JSON.stringify(templateUsage));

    // ✅ Navigate to the template preview page
    navigate(`/templates/${selectedTemplate.route}`);
  };

  const handleBack = () => navigate("/templates");

  // Animation variants
  const formVariant = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fieldVariant = {
    hidden: { opacity: 0, y: 25 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, type: "spring", stiffness: 120 },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-green-50 to-emerald-100 flex items-center justify-center px-6 overflow-hidden relative">
      {/* Floating background blobs */}
      <motion.div
        className="absolute w-80 h-80 bg-green-300 opacity-30 rounded-full blur-3xl top-10 left-20"
        animate={{
          y: [0, -40, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />
      <motion.div
        className="absolute w-72 h-72 bg-emerald-400 opacity-25 rounded-full blur-3xl bottom-10 right-20"
        animate={{
          y: [0, 40, 0],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />

      <motion.form
        onSubmit={handleSubmit}
        className="backdrop-blur-lg bg-white/70 shadow-2xl rounded-3xl p-10 w-full max-w-md border border-green-200 relative"
        variants={formVariant}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-3xl font-bold text-green-700 mb-2 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Enter Your Basic Details
        </motion.h1>

        {selectedTemplate && (
          <motion.p
            className="text-center text-gray-700 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            You selected:{" "}
            <span className="font-semibold text-green-700">
              {selectedTemplate.name}
            </span>
          </motion.p>
        )}

        {["fullName", "email", "phone"].map((field, i) => (
          <motion.div
            className="mb-5"
            key={field}
            custom={i}
            variants={fieldVariant}
            initial="hidden"
            animate="visible"
          >
            <label className="block text-gray-700 font-medium mb-2 capitalize">
              {field.replace(/([A-Z])/g, " $1")}
            </label>
            <motion.input
              whileFocus={{
                scale: 1.04,
                borderColor: "#22c55e",
                boxShadow: "0 0 10px rgba(34,197,94,0.4)",
              }}
              transition={{ type: "spring", stiffness: 280 }}
              type={field === "email" ? "email" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${
                errors[field]
                  ? "border-red-500 focus:ring-red-400"
                  : "focus:ring-green-400"
              } bg-white/80 transition-all`}
              placeholder={`Enter your ${
                field === "fullName" ? "full name" : field
              }`}
            />
            {errors[field] && (
              <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
            )}
          </motion.div>
        ))}

        <motion.div className="flex items-center justify-between mt-8 space-x-3">
          <motion.button
            type="button"
            onClick={handleBack}
            className="w-1/3 bg-gray-200 text-green-700 py-3 rounded-lg font-semibold border border-green-300 hover:bg-green-100 transition-all"
            whileHover={{
              scale: 1.05,
              backgroundColor: "#d1fae5",
              boxShadow: "0 0 10px rgba(34,197,94,0.3)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Back
          </motion.button>

          <motion.button
            type="submit"
            className="w-2/3 bg-green-500 text-white py-3 rounded-lg font-semibold transition-all hover:bg-green-600 hover:shadow-xl"
            whileHover={{
              scale: 1.06,
              boxShadow: "0px 6px 20px rgba(34,197,94,0.4)",
              backgroundColor: "#16a34a",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Save & Continue
          </motion.button>
        </motion.div>

        <motion.div
          className="mt-6 text-center text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Your details are stored securely in your browser.
        </motion.div>
      </motion.form>
    </div>
  );
};

export default ResumeForm;
