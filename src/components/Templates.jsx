// ✅ src/components/Templates.jsx
import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

// ✅ Curated Template List
const templatesList = [
  {
    id: 1,
    name: "Academic Template",
    route: "academic",
    preview:
      "https://images.template.net/474961/Academic-Paper-Template-edit-online.png",
    desc: "Perfect for educators, students, and researchers.",
  },
  {
    id: 2,
    name: "Classic Template",
    route: "classic",
    preview:
      "https://img.freepik.com/premium-vector/exclusive-vintage-design-with-words-classical-perfect-logos-with-classic-theme_329705-604.jpg",
    desc: "A timeless, balanced layout suitable for most professions.",
  },
  {
    id: 3,
    name: "Corporate Executive Template",
    route: "corporate-executive",
    preview:
      "https://www.adobe.com/acrobat/business/resources/media_1857a0989a2adba330b4349e0b7a8828f80c1131a.png?width=750&format=png&optimize=medium",
    desc: "Tailored for executives and business professionals.",
  },
  {
    id: 4,
    name: "Engineering Template",
    route: "engineering",
    preview:
      "https://proposable.com/wp-content/uploads/2020/06/Engineering-THumb.jpg",
    desc: "Optimized for engineers and technical roles.",
  },
  {
    id: 5,
    name: "Entry Level Template",
    route: "entry-level",
    preview:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ZoXG0T7GH91a5DRhGcyhOhgJww4fwZWnKg&s",
    desc: "Ideal for students and freshers starting their careers.",
  },
  {
    id: 6,
    name: "Medical Professional Template",
    route: "medical-professional",
    preview:
      "https://img.freepik.com/free-vector/medical-resume-template_23-2148820186.jpg",
    desc: "Built for doctors, nurses, and healthcare professionals.",
  },
  {
    id: 7,
    name: "Minimalist Template",
    route: "minimalist",
    preview:
      "https://marketplace.canva.com/EAE52MR2DGE/1/0/1600w/canva-brown-monochrome-simple-minimalist-presentation-template-pXXnSdotZa0.jpg",
    desc: "Clean and simple layout for a professional look.",
  },
  {
    id: 8,
    name: "Modern Sidebar Template",
    route: "modern-sidebar",
    preview:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Jach59rzjZTDAQgKG9B3r9e8VSugPLSeeA&s",
    desc: "Stylish sidebar design for clear readability.",
  },
  {
    id: 9,
    name: "Tech Professional Template",
    route: "tech-professional",
    preview:
      "https://images.template.net/257231/Tech-Company-Professional-Cover-Page-Template-edit-online.png",
    desc: "Tailored for IT, developers, and software engineers.",
  },
  {
    id: 10,
    name: "Visual Designer Template",
    route: "visual-designer",
    preview:
      "https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/305292898/original/9704b7ffb05010cf94af1950b49e77bc5627a4f3/modern-graphic-design-and-cover-letter.jpg",
    desc: "Perfect for designers and creative professionals.",
  },
];

const Templates = () => {
  const navigate = useNavigate();

  // ✅ When user selects a template
  const handleSelect = (template) => {
    // Store selected template in localStorage
    localStorage.setItem("selectedTemplate", JSON.stringify(template));

    // Smooth animated redirect to ResumeForm
    setTimeout(() => {
      navigate("/resume-form"); // navigate to your ResumeForm.jsx page
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 text-gray-900">
      {/* ===== Header ===== */}
      <header className="flex justify-between items-center px-8 py-4 shadow bg-white/90 backdrop-blur-md border-b border-green-200 sticky top-0 z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl font-bold text-green-700"
        >
          🌟 Choose Your Resume Template
        </motion.h2>

        <Link
          to="/home"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          🔙 Back
        </Link>
      </header>

      {/* ===== Template Grid ===== */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-8 py-12 max-w-7xl mx-auto"
      >
        {templatesList.map((t) => (
          <motion.div
            key={t.id}
            whileHover={{ scale: 1.05, rotate: 0.5 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl border border-green-200 cursor-pointer transition-all group"
            onClick={() => handleSelect(t)}
          >
            {/* Template Image */}
            <div className="overflow-hidden relative">
              <motion.img
                src={t.preview}
                alt={t.name}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            </div>

            {/* Template Info */}
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-green-700 mb-2">
                {t.name}
              </h3>
              <p className="text-gray-500 text-sm mb-4">{t.desc}</p>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="bg-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-700 transition"
              >
                Select
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-6 border-t border-green-200 bg-white/60 backdrop-blur-md">
        © {new Date().getFullYear()} Resumix — Crafted with 💚 to help you shine.
      </footer>
    </div>
  );
};

export default Templates;
