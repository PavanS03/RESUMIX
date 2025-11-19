import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Role Toggle Component
const RoleToggleSwitch = ({ role, setRole }) => {
  return (
    <div className="flex items-center space-x-4 select-none">
      <span className="text-green-700 font-medium">Role:</span>
      <div
        className="relative cursor-pointer w-36 h-10 bg-green-200 rounded-full shadow-inner transition-colors duration-300"
        onClick={() => setRole(role === "user" ? "admin" : "user")}
        role="switch"
        aria-checked={role === "admin"}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            setRole(role === "user" ? "admin" : "user");
          }
        }}
      >
        <div
          className={`absolute top-1 left-1 w-16 h-8 rounded-full bg-green-600 shadow-md transform transition-transform duration-300 ${
            role === "admin" ? "translate-x-20" : "translate-x-0"
          }`}
        ></div>

        <div className="relative z-10 flex justify-between items-center h-full px-2 text-sm font-semibold text-green-900">
          <span
            className={`w-16 text-center select-none ${
              role === "user" ? "text-white" : "text-green-700"
            }`}
          >
            User
          </span>
          <span
            className={`w-16 text-center select-none ${
              role === "admin" ? "text-white" : "text-green-700"
            }`}
          >
            Admin
          </span>
        </div>
      </div>
    </div>
  );
};

// ✅ Register Page with animated soft green background
const Register = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const setRole = (newRole) => {
    setForm((prev) => ({ ...prev, role: newRole }));
    setErrors({ ...errors, role: null });
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!form.username.trim() || form.username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }
    if (!emailRegex.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.password || form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find((u) => u.email === form.email);

    if (userExists) {
      setErrors({ email: "Email already registered" });
      setLoading(false);
      return;
    }

    const newUser = {
      username: form.username,
      email: form.email,
      password: form.password,
      role: form.role,
      registeredAt: new Date().toLocaleString(),
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-green-50 flex items-center justify-center">
      {/* Animated background gradient */}
      <div className="absolute inset-0 animate-gradientMove bg-gradient-to-br from-green-100 via-green-200 to-green-300 opacity-60"></div>

      <div
        className={`relative z-10 w-full max-w-md transform transition-all duration-1000 ease-out ${
          isLoaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-green-300 relative overflow-hidden space-y-6 animate-formFloat"
        >
          <div className="text-center mb-8">
            <div className="inline-block p-3 bg-gradient-to-r from-green-600 to-green-500 rounded-2xl mb-4 shadow-lg animate-bounce-smooth">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                ></path>
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-green-700 mb-2">
              Create Account
            </h2>
            <p className="text-gray-600 text-sm animate-fadeIn">
              Join us today and start your journey
            </p>
          </div>

          {/* Username */}
          <div className="relative">
            <input
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              onFocus={() => handleFocus("username")}
              onBlur={handleBlur}
              className={`peer w-full px-4 py-3 bg-gray-50/50 border-2 rounded-xl transition-all duration-300 placeholder-transparent focus:outline-none focus:bg-white ${
                errors.username
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-green-500"
              }`}
              placeholder="Username"
              id="username"
            />
            <label
              htmlFor="username"
              className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                form.username || focusedField === "username"
                  ? "-top-2.5 text-xs bg-white px-2 text-green-600 font-medium"
                  : "top-3 text-gray-500"
              }`}
            >
              Username
            </label>
            {errors.username && (
              <p className="text-red-500 text-sm mt-2 animate-shake">
                {errors.username}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onFocus={() => handleFocus("email")}
              onBlur={handleBlur}
              className={`peer w-full px-4 py-3 bg-gray-50/50 border-2 rounded-xl transition-all duration-300 placeholder-transparent focus:outline-none focus:bg-white ${
                errors.email
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-green-500"
              }`}
              placeholder="Email"
              id="email"
            />
            <label
              htmlFor="email"
              className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                form.email || focusedField === "email"
                  ? "-top-2.5 text-xs bg-white px-2 text-green-600 font-medium"
                  : "top-3 text-gray-500"
              }`}
            >
              Email Address
            </label>
            {errors.email && (
              <p className="text-red-500 text-sm mt-2 animate-shake">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              onFocus={() => handleFocus("password")}
              onBlur={handleBlur}
              className={`peer w-full px-4 py-3 bg-gray-50/50 border-2 rounded-xl transition-all duration-300 placeholder-transparent focus:outline-none focus:bg-white ${
                errors.password
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-green-500"
              }`}
              placeholder="Password"
              id="password"
            />
            <label
              htmlFor="password"
              className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                form.password || focusedField === "password"
                  ? "-top-2.5 text-xs bg-white px-2 text-green-600 font-medium"
                  : "top-3 text-gray-500"
              }`}
            >
              Password
            </label>
            {errors.password && (
              <p className="text-red-500 text-sm mt-2 animate-shake">
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              onFocus={() => handleFocus("confirmPassword")}
              onBlur={handleBlur}
              className={`peer w-full px-4 py-3 bg-gray-50/50 border-2 rounded-xl transition-all duration-300 placeholder-transparent focus:outline-none focus:bg-white ${
                errors.confirmPassword
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-green-500"
              }`}
              placeholder="Confirm Password"
              id="confirmPassword"
            />
            <label
              htmlFor="confirmPassword"
              className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                form.confirmPassword || focusedField === "confirmPassword"
                  ? "-top-2.5 text-xs bg-white px-2 text-green-600 font-medium"
                  : "top-3 text-gray-500"
              }`}
            >
              Confirm Password
            </label>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-2 animate-shake">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Role Toggle */}
          <RoleToggleSwitch role={form.role} setRole={setRole} />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-6 bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold rounded-xl shadow-lg transform transition-all duration-300 ${
              loading
                ? "opacity-70 cursor-not-allowed"
                : "hover:shadow-2xl hover:scale-105"
            }`}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-green-600 hover:text-green-800 font-semibold transition-colors duration-300 hover:underline"
              >
                Sign In
              </a>
            </p>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradientMove {
          background-size: 200% 200%;
          animation: gradientMove 10s ease infinite;
        }

        @keyframes formFloat {
          0% { transform: scale(0.95) translateY(20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .animate-formFloat {
          animation: formFloat 0.8s ease forwards;
        }

        @keyframes bounceSmooth {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-smooth {
          animation: bounceSmooth 3s infinite ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-in forwards;
        }
      `}</style>
    </div>
  );
};

export default Register;
