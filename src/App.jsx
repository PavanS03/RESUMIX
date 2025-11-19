// ✅ src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ===== User Components =====
import AnimationPage from "./components/AnimationPage";
import HomePage from "./components/HomePage";
import About from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import Templates from "./components/Templates";
import ResumeForm from "./components/ResumeForm";
import DomainSelection from "./components/DomainSelection";
import ExperienceSelection from "./components/ExperienceSelection";
import TemplateSelection from "./components/TemplateSelection";
import UserDetails from "./components/UserDetails";
import ResumeBuilder from "./components/ResumeBuilder";
import Register from "./components/Register";
import Login from "./components/Login";
import UserFeedback from "./components/UserFeedback";
import ATSResumeChecker from "./components/ATSResumeChecker";

// ===== Normal Resume Templates =====
import AcademicTemplate from "./templates/AcademicTemplate";
import ClassicTemplate from "./templates/ClassicTemplate";
import CompactTemplate from "./templates/CompactTemplate";
import EngineeringTemplate from "./templates/EngineeringTemplate";
import EntryLevelTemplate from "./templates/EntryLevelTemplate";
import MedicalProfessionalTemplate from "./templates/MedicalProfessionalTemplate";
import MinimalistTemplate from "./templates/MinimalistTemplate";
import ModernSidebar from "./templates/ModernSidebar";
import PhotoHeaderTemplate from "./templates/PhotoHeaderTemplate";
import TechProfessionalTemplate from "./templates/TechProfessionalTemplate";
import VisualDesignerTemplate from "./templates/VisualDesignerTemplate";

// ===== Admin Components =====
import AdminHome from "./adminPage/AdminHome";
import AdminReports from "./adminPage/AdminReports";
import AdminTemplates from "./adminPage/AdminTemplates";
import AdminDomains from "./adminPage/AdminDomains";
import AdminFeedback from "./adminPage/AdminFeedback";
import AdminUserPage from "./adminPage/AdminUserPag";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* ===== Auth & Landing ===== */}
        <Route path="/" element={<AnimationPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* ===== User Flow ===== */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/resume-form" element={<ResumeForm />} />
        <Route path="/feedback" element={<UserFeedback />} />
        <Route path="/ats-resume-checker" element={<ATSResumeChecker />} />

        {/* ===== New Dynamic Resume Builder Flow ===== */}
        <Route path="/domain-selection" element={<DomainSelection />} />
        <Route path="/experience-selection" element={<ExperienceSelection />} />
        <Route path="/select-template" element={<TemplateSelection />} />
        <Route path="/user-details" element={<UserDetails />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />

        {/* ===== Classic Templates (Static) ===== */}
        <Route path="/templates/academic" element={<AcademicTemplate />} />
        <Route path="/templates/classic" element={<ClassicTemplate />} />
        <Route path="/templates/compact" element={<CompactTemplate />} />
        <Route path="/templates/engineering" element={<EngineeringTemplate />} />
        <Route path="/templates/entry-level" element={<EntryLevelTemplate />} />
        <Route
          path="/templates/medical-professional"
          element={<MedicalProfessionalTemplate />}
        />
        <Route path="/templates/minimalist" element={<MinimalistTemplate />} />
        <Route path="/templates/modern-sidebar" element={<ModernSidebar />} />
        <Route
          path="/templates/photo-header"
          element={<PhotoHeaderTemplate />}
        />
        <Route
          path="/templates/tech-professional"
          element={<TechProfessionalTemplate />}
        />
        <Route
          path="/templates/visual-designer"
          element={<VisualDesignerTemplate />}
        />

        {/* ===== Admin Flow ===== */}
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/domains" element={<AdminDomains />} />
        <Route path="/admin/feedback" element={<AdminFeedback />} />
        <Route path="/admin/templates" element={<AdminTemplates />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/users" element={<AdminUserPage />} />

        {/* ===== 404 Page ===== */}
        <Route
          path="*"
          element={
            <div className="text-center mt-20 text-3xl font-semibold text-gray-700">
              ⚠️ 404 Error — Page Not Found!
            </div>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
