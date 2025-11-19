// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
    setServerError("");
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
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

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!foundUser) {
      setServerError("Invalid email or password");
      return;
    }

    localStorage.setItem("user", JSON.stringify(foundUser));
    if (foundUser.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-green-50 via-green-100 to-green-200 p-6 overflow-hidden relative">
      {/* Animated glowing circles background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-glow"></div>
      <div className="absolute top-20 right-10 w-60 h-60 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-glow animation-delay-2000"></div>
      <div className="absolute bottom-10 left-20 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-glow animation-delay-4000"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white bg-opacity-90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-green-300 animate-slideInUp"
      >
        <h2 className="text-3xl font-extrabold text-center text-green-700 mb-8 tracking-wide drop-shadow-lg animate-textGlow">
          Login to your account
        </h2>

        {serverError && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-5 font-semibold shadow-inner animate-shake">
            {serverError}
          </div>
        )}

        <label className="block mb-6">
          <span className="text-gray-700 text-lg font-medium">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={`mt-2 block w-full px-4 py-3 rounded-xl border text-lg font-medium placeholder-green-300 focus:outline-none focus:ring-4 focus:ring-green-300 transition-shadow ${
              errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-300"
            }`}
            placeholder="name@example.com"
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-2 font-semibold">{errors.email}</p>
          )}
        </label>

        <label className="block mb-8 relative">
          <span className="text-gray-700 text-lg font-medium">Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className={`mt-2 block w-full px-4 py-3 rounded-xl border text-lg font-medium placeholder-green-300 focus:outline-none focus:ring-4 focus:ring-green-300 transition-shadow ${
              errors.password ? "border-red-500 focus:ring-red-400" : "border-gray-300"
            }`}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="text-red-600 text-sm mt-2 font-semibold">{errors.password}</p>
          )}
        </label>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-green-600 via-green-500 to-green-400 text-white text-xl font-extrabold rounded-2xl shadow-lg hover:scale-105 transform transition-transform duration-300 active:scale-95 focus:outline-none focus:ring-4 focus:ring-green-400 focus:ring-opacity-75 animate-buttonPulse"
        >
          Login
        </button>

        <p className="text-center text-green-700 mt-7 text-base font-medium">
          Don’t have an account?{" "}
          <a className="text-green-600 hover:underline hover:text-green-800 transition-colors duration-300" href="/register">
            Register
          </a>
        </p>
      </form>

      {/* Tailwind custom animations */}
      <style>{`
        @keyframes glow {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.1);
          }
        }
        .animate-glow {
          animation: glow 6s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes slideInUp {
          0% {
            opacity: 0;
            transform: translateY(4rem);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideInUp {
          animation: slideInUp 0.8s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        @keyframes textGlow {
          0%, 100% {
            text-shadow: 0 0 5px #22c55e, 0 0 15px #4ade80;
          }
          50% {
            text-shadow: 0 0 15px #4ade80, 0 0 25px #86efac;
          }
        }
        .animate-textGlow {
          animation: textGlow 3s ease-in-out infinite;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animate-shake {
          animation: shake 0.6s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes buttonPulse {
          0%, 100% {
            box-shadow: 0 0 15px rgba(74, 222, 128, 0.7), 0 0 30px rgba(74, 222, 128, 0.4);
          }
          50% {
            box-shadow: 0 0 35px rgba(74, 222, 128, 1), 0 0 60px rgba(74, 222, 128, 0.6);
          }
        }
        .animate-buttonPulse {
          animation: buttonPulse 2.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Login;
