import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const defaultDomains = [
  {
    id: "it",
    name: "Information Technology",
    color: "from-blue-400 to-blue-600",
    icon: "💻",
    desc: "Develop, code, and build innovative software solutions.",
    hold: false,
  },
  {
    id: "design",
    name: "Design & Creative",
    color: "from-pink-400 to-pink-600",
    icon: "🎨",
    desc: "Showcase creativity with stunning visuals and layouts.",
    hold: false,
  },
  {
    id: "marketing",
    name: "Marketing & Sales",
    color: "from-yellow-400 to-orange-500",
    icon: "📈",
    desc: "Craft strategies that connect brands with customers.",
    hold: false,
  },
  {
    id: "finance",
    name: "Finance & Accounting",
    color: "from-green-400 to-emerald-600",
    icon: "💰",
    desc: "Manage numbers and drive business profitability.",
    hold: false,
  },
  {
    id: "education",
    name: "Education & Training",
    color: "from-purple-400 to-indigo-600",
    icon: "📚",
    desc: "Inspire minds and shape the future through learning.",
    hold: false,
  },
  {
    id: "healthcare",
    name: "Healthcare & Medicine",
    color: "from-red-400 to-rose-600",
    icon: "🩺",
    desc: "Serve humanity with compassion and medical expertise.",
    hold: false,
  },
  {
    id: "engineering",
    name: "Engineering & Manufacturing",
    color: "from-gray-400 to-gray-600",
    icon: "⚙️",
    desc: "Design, test, and build the infrastructure of tomorrow.",
    hold: false,
  },
  {
    id: "law",
    name: "Law & Legal Services",
    color: "from-indigo-500 to-blue-700",
    icon: "⚖️",
    desc: "Advocate justice, policy, and fair governance.",
    hold: false,
  },
  {
    id: "arts",
    name: "Arts & Entertainment",
    color: "from-rose-400 to-pink-700",
    icon: "🎭",
    desc: "Bring imagination to life through art, music, and creativity.",
    hold: false,
  },
  {
    id: "management",
    name: "Business & Management",
    color: "from-teal-400 to-cyan-600",
    icon: "🧠",
    desc: "Lead teams, projects, and organizations toward success.",
    hold: false,
  },
];

const AdminDomains = () => {
  const [domains, setDomains] = useState([]);
  const [form, setForm] = useState({ name: "", desc: "", color: "", icon: "", hold: false });
  const [editingIndex, setEditingIndex] = useState(null);
  const navigate = useNavigate();

  // Load domains from localStorage or defaults
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("domains"));
    if (stored && stored.length > 0) {
      setDomains(stored);
    } else {
      setDomains(defaultDomains);
      localStorage.setItem("domains", JSON.stringify(defaultDomains));
    }
  }, []);

  const saveDomains = (updatedDomains) => {
    setDomains(updatedDomains);
    localStorage.setItem("domains", JSON.stringify(updatedDomains));
    window.dispatchEvent(new Event("storage"));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.desc.trim() || !form.color.trim()) return;

    const newDomain = {
      ...form,
      id: form.name.toLowerCase().replace(/\s+/g, "-"),
    };

    const updated =
      editingIndex !== null
        ? domains.map((d, i) => (i === editingIndex ? newDomain : d))
        : [...domains, newDomain];

    saveDomains(updated);
    setEditingIndex(null);
    setForm({ name: "", desc: "", color: "", icon: "", hold: false });
  };

  const handleDelete = (index) => {
    const updated = domains.filter((_, i) => i !== index);
    saveDomains(updated);
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setForm(domains[index]);
  };

  const toggleHold = (index) => {
    const updated = domains.map((d, i) =>
      i === index ? { ...d, hold: !d.hold } : d
    );
    saveDomains(updated);
  };

  const refreshAllDomains = () => {
    saveDomains(defaultDomains);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-8 relative overflow-hidden">
      {/* Floating Background */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-25"
        animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-48 h-48 bg-blue-200 rounded-full blur-3xl opacity-25"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />

      {/* Header */}
      <motion.header
        className="flex justify-between items-center mb-8 bg-white/80 p-4 rounded-2xl shadow-lg backdrop-blur-md"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-3xl font-bold text-green-700">🌍 Domain Management</h1>
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/admin")}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow-md transition"
          >
            🔙 Back to Admin Home
          </button>
          <button
            onClick={refreshAllDomains}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg shadow-md transition"
          >
            ♻️ Refresh All Domains
          </button>
        </div>
      </motion.header>

      {/* Add / Edit Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl mx-auto mb-10 border border-green-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-semibold text-green-600 mb-4">
          {editingIndex !== null ? "✏️ Edit Domain" : "➕ Add New Domain"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Domain Name (e.g. Healthcare)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <input
            type="text"
            placeholder="Gradient (e.g. from-red-400 to-red-600)"
            value={form.color}
            onChange={(e) => setForm({ ...form, color: e.target.value })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <input
            type="text"
            placeholder="Icon (e.g. 💻, 🎨, ⚙️)"
            value={form.icon}
            onChange={(e) => setForm({ ...form, icon: e.target.value })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <textarea
            placeholder="Domain Description"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none col-span-2"
          />
        </div>

        <div className="flex justify-end gap-3 mt-5">
          {editingIndex !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingIndex(null);
                setForm({ name: "", desc: "", color: "", icon: "", hold: false });
              }}
              className="bg-gray-300 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
          >
            {editingIndex !== null ? "Update Domain" : "Add Domain"}
          </button>
        </div>
      </motion.form>

      {/* Domain List Cards */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <AnimatePresence>
          {domains.map((d, i) => (
            <motion.div
              key={d.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: d.hold ? 0.95 : 1,
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className={`bg-gradient-to-r ${d.color} text-white p-6 rounded-2xl shadow-xl relative overflow-hidden`}
            >
              {/* On Hold Overlay */}
              {d.hold && (
                <motion.div
                  className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-lg font-semibold rounded-2xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  ⏸ On Hold
                </motion.div>
              )}

              <div className="text-5xl mb-3">{d.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{d.name}</h3>
              <p className="text-sm opacity-90 mb-4">{d.desc}</p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => toggleHold(i)}
                  className={`px-4 py-1 rounded-lg transition ${
                    d.hold
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-blue-500 hover:bg-blue-600"
                  } text-white`}
                >
                  {d.hold ? "Resume" : "Hold"}
                </button>
                <button
                  onClick={() => handleEdit(i)}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-1 rounded-lg transition"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="bg-white/20 hover:bg-red-500 text-white px-4 py-1 rounded-lg transition"
                >
                  ❌ Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AdminDomains;
