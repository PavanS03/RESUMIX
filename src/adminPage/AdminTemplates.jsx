import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// ✅ Templates synced from user Templates.jsx
const templatesList = [
  {
    id: "academic",
    name: "Academic Template",
    preview:
      "https://images.template.net/474961/Academic-Paper-Template-edit-online.png",
  },
  {
    id: "classic",
    name: "Classic Template",
    preview:
      "https://img.freepik.com/premium-vector/exclusive-vintage-design-with-words-classical-perfect-logos-with-classic-theme_329705-604.jpg",
  },
  {
    id: "corporate-executive",
    name: "Corporate Executive Template",
    preview:
      "https://www.adobe.com/acrobat/business/resources/media_1857a0989a2adba330b4349e0b7a8828f80c1131a.png?width=750&format=png&optimize=medium",
  },
  {
    id: "engineering",
    name: "Engineering Template",
    preview:
      "https://proposable.com/wp-content/uploads/2020/06/Engineering-THumb.jpg",
  },
  {
    id: "entry-level",
    name: "Entry Level Template",
    preview:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ZoXG0T7GH91a5DRhGcyhOhgJww4fwZWnKg&s",
  },
  {
    id: "medical-professional",
    name: "Medical Professional Template",
    preview:
      "https://img.freepik.com/free-vector/medical-resume-template_23-2148820186.jpg",
  },
  {
    id: "minimalist",
    name: "Minimalist Template",
    preview:
      "https://marketplace.canva.com/EAE52MR2DGE/1/0/1600w/canva-brown-monochrome-simple-minimalist-presentation-template-pXXnSdotZa0.jpg",
  },
  {
    id: "modern-sidebar",
    name: "Modern Sidebar Template",
    preview:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Jach59rzjZTDAQgKG9B3r9e8VSugPLSeeA&s",
  },
  {
    id: "tech-professional",
    name: "Tech Professional Template",
    preview:
      "https://images.template.net/257231/Tech-Company-Professional-Cover-Page-Template-edit-online.png",
  },
  {
    id: "visual-designer",
    name: "Visual Designer Template",
    preview:
      "https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/305292898/original/9704b7ffb05010cf94af1950b49e77bc5627a4f3/modern-graphic-design-and-cover-letter.jpg",
  },
];

const AdminTemplates = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);

  // ✅ Load templates from localStorage or initialize
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("templates"));
    if (stored && stored.length > 0) {
      setTemplates(stored);
    } else {
      const initialized = templatesList.map((t) => ({ ...t, hold: false }));
      setTemplates(initialized);
      localStorage.setItem("templates", JSON.stringify(initialized));
    }
  }, []);

  // ✅ Toggle single template hold
  const handleHoldToggle = (index) => {
    const updated = [...templates];
    updated[index].hold = !updated[index].hold;
    setTemplates(updated);
    localStorage.setItem("templates", JSON.stringify(updated));
  };

  // ✅ Hold all templates
  const holdAll = () => {
    const updated = templates.map((t) => ({ ...t, hold: true }));
    setTemplates(updated);
    localStorage.setItem("templates", JSON.stringify(updated));
    alert("🚫 All templates have been put on hold!");
  };

  // ✅ Restart (Enable All)
  const restartAll = () => {
    const updated = templates.map((t) => ({ ...t, hold: false }));
    setTemplates(updated);
    localStorage.setItem("templates", JSON.stringify(updated));
    alert("✅ All templates have been re-enabled!");
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-green-50 via-white to-green-100">
      {/* ===== Back Button ===== */}
      <motion.button
        onClick={() => navigate("/admin")}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gray-700 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800 mb-6 transition"
      >
        🔙 Back to Dashboard
      </motion.button>

      {/* ===== Header ===== */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-green-700 mb-6 text-center"
      >
        📂 Manage Templates Access
      </motion.h1>

      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
        Control which templates are available for users.  
        You can <b>Hold</b> specific templates or disable all templates at once.  
        Held templates will be unavailable for selection by users.
      </p>

      {/* ===== Control Buttons ===== */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <motion.button
          onClick={holdAll}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold px-8 py-3 rounded-lg hover:from-red-600 hover:to-orange-600 shadow-lg transition"
        >
          🚫 Hold All Templates
        </motion.button>

        <motion.button
          onClick={restartAll}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold px-8 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 shadow-lg transition"
        >
          🔄 Restart / Enable All Templates
        </motion.button>
      </div>

      {/* ===== Templates Grid ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
      >
        {templates.map((t, idx) => (
          <motion.div
            key={t.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className={`bg-white shadow-lg rounded-2xl overflow-hidden border border-green-200 cursor-pointer transition-all group ${
              t.hold ? "opacity-60" : ""
            }`}
          >
            {/* Image Section */}
            <div className="relative overflow-hidden">
              <motion.img
                src={t.preview}
                alt={t.name}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            </div>

            {/* Info Section */}
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-green-700 mb-2">
                {t.name}
              </h3>

              <motion.button
                onClick={() => handleHoldToggle(idx)}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-md font-medium shadow-md transition-all ${
                  t.hold
                    ? "bg-gray-500 text-white hover:bg-gray-600"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {t.hold ? "Held (Disabled)" : "Hold Template"}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ===== Footer ===== */}
      <footer className="mt-14 text-center text-gray-600 text-sm">
        © 2025 RESUMIX | Template Control Panel
      </footer>
    </div>
  );
};

export default AdminTemplates;
