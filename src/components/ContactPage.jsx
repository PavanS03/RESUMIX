import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ContactPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [userReports, setUserReports] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [hasNotification, setHasNotification] = useState(false);
  const [isOldUser, setIsOldUser] = useState(false);

  // ✅ Load logged-in user info (from localStorage)
  useEffect(() => {
    const loggedEmail = localStorage.getItem("loggedInUserEmail");

    if (loggedEmail) {
      const allUsers = JSON.parse(localStorage.getItem("users")) || [];
      const foundUser = allUsers.find((u) => u.email === loggedEmail);
      if (foundUser) {
        setLoggedInUser(foundUser);
        setFormData((prev) => ({
          ...prev,
          name: foundUser.username,
          email: foundUser.email,
        }));
      }
    } else {
      setLoggedInUser(null);
    }
  }, []);

  // ✅ Load reports for the *specific* logged-in user
  const loadUserReports = () => {
    const storedReports =
      JSON.parse(localStorage.getItem("contactReports")) || [];
    const emailToMatch =
      loggedInUser?.email || localStorage.getItem("loggedInUserEmail");

    if (emailToMatch) {
      const filteredReports = storedReports.filter(
        (report) => report.email === emailToMatch
      );

      // Store only that user's reports
      setUserReports(filteredReports.reverse());
      setIsOldUser(filteredReports.length > 0);

      // Check if admin has replied but user hasn't viewed
      const hasUnread = filteredReports.some(
        (r) => r.reply && !r.viewedByUser
      );
      setHasNotification(hasUnread);
    } else {
      setUserReports([]); // No logged-in user → no messages
      setIsOldUser(false);
      setHasNotification(false);
    }
  };

  useEffect(() => {
    if (loggedInUser) {
      loadUserReports();
      const interval = setInterval(loadUserReports, 2000);
      return () => clearInterval(interval);
    }
  }, [loggedInUser]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Submit new message (isolated per user)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loggedInUser) {
      alert("⚠️ Please log in before sending a message!");
      return;
    }

    const reports = JSON.parse(localStorage.getItem("contactReports")) || [];

    const newReport = {
      id: Date.now(),
      name: loggedInUser.username,
      email: loggedInUser.email,
      subject: formData.subject,
      message: formData.message,
      reply: "",
      viewedByUser: true,
      date: new Date().toLocaleString(),
    };

    reports.push(newReport);
    localStorage.setItem("contactReports", JSON.stringify(reports));
    alert("✅ Message sent successfully!");
    setFormData({ ...formData, subject: "", message: "" });
    loadUserReports();
  };

  // ✅ Mark replies as viewed when user loads the page
  useEffect(() => {
    if (loggedInUser && userReports.length > 0) {
      const allReports = JSON.parse(localStorage.getItem("contactReports")) || [];
      const updatedReports = allReports.map((r) =>
        r.email === loggedInUser.email ? { ...r, viewedByUser: true } : r
      );
      localStorage.setItem("contactReports", JSON.stringify(updatedReports));
      setHasNotification(false);
    }
  }, [userReports, loggedInUser]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-200 text-gray-900 relative overflow-hidden">
      {/* 🌈 Floating Background Design */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <motion.div
          className="absolute top-16 left-10 w-32 h-32 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          animate={{ y: [0, 40, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        ></motion.div>
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-green-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60"
          animate={{ y: [0, -40, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        ></motion.div>
      </div>

      {/* 🔔 Notification Badge */}
      <AnimatePresence>
        {hasNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="fixed top-6 right-6 bg-green-600 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 z-50 border border-green-300"
          >
            <motion.span
              className="text-xl animate-pulse"
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              🔔
            </motion.span>
            <span className="font-medium tracking-wide">
              You have new replies from the admin!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Section */}
      <motion.section
        className="text-center py-16 bg-gradient-to-r from-green-400 to-green-500 text-white shadow-md relative z-10"
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-5xl font-extrabold mb-3 drop-shadow-md"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          Contact Us
        </motion.h1>
        <motion.p
          className="text-lg max-w-2xl mx-auto text-green-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Have questions or feedback? Reach out to our support team anytime —
          we’re here to help you.
        </motion.p>
        <motion.button
          onClick={() => navigate("/home")}
          className="mt-6 px-6 py-2 bg-white text-green-600 rounded-full font-semibold shadow hover:bg-green-50 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Home
        </motion.button>
      </motion.section>

      {/* Main Content */}
      <section className="px-8 py-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 relative z-10">
        {/* Form Section */}
        <motion.div
          className="bg-white p-8 rounded-2xl shadow-lg border border-green-200 backdrop-blur-lg hover:shadow-2xl transition-all duration-300"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
            {isOldUser
              ? "Send a New Message"
              : "Welcome! Send Your First Message"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              disabled
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 cursor-not-allowed"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 cursor-not-allowed"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none bg-gray-50"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none bg-gray-50"
            ></textarea>

            <motion.button
              type="submit"
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 shadow-md transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        {/* User Messages */}
        <AnimatePresence>
          {isOldUser && (
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-lg border border-green-200 space-y-4 overflow-y-auto max-h-[600px] hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
                Your Previous Messages & Replies
              </h2>

              {userReports.length === 0 ? (
                <p className="text-gray-500 text-center">No messages yet.</p>
              ) : (
                userReports.map((r) => (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="border border-green-100 rounded-xl p-4 bg-gray-50 hover:bg-green-50 transition"
                  >
                    <p>
                      <span className="font-semibold">Subject:</span> {r.subject}
                    </p>
                    <p>
                      <span className="font-semibold">Message:</span> {r.message}
                    </p>
                    {r.reply ? (
                      <motion.p
                        className="text-blue-600 mt-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <span className="font-semibold">Admin Reply:</span>{" "}
                        {r.reply}
                      </motion.p>
                    ) : (
                      <p className="text-gray-400 mt-2 italic">
                        Awaiting admin reply...
                      </p>
                    )}
                    <p className="text-gray-400 text-sm mt-1">Sent: {r.date}</p>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default ContactPage;
