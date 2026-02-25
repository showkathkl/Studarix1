import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* HOME */
import First from "./components/First";

/* LOGIN + REGISTER */
import Login from "./pages/Login";
import Register from "./pages/Register";

/* PROTECTED ROUTE */
import ProtectedRoute from "./components/ProtectedRoute";

/* SCHOLAR DASHBOARD LAYOUT */
import Scholardashboard from "./pages/Scholardashboard";

/* SCHOLAR PAGES */
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AcademicRecords from "./pages/AcademicRecords";
import Attendance from "./pages/Attendance";
import FeePayments from "./pages/FeePayments";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Schedule from "./pages/Schedule";
import Settings from "./pages/Settings";

/* ================= ADMIN MODULE ================= */

import AdminDashboardLayout from "./pages/admin/AdminDashboardLayout";
import AdminHome from "./pages/admin/AdminHome";
import AdminProfile from "./pages/admin/AdminProfile";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageTeachers from "./pages/admin/ManageTeachers";
import ManageCourses from "./pages/admin/ManageCourses";
import Reports from "./pages/admin/Reports";
import AdminSettings from "./pages/admin/AdminSettings";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route path="/" element={<First />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* ================= SCHOLAR DASHBOARD ================= */}
        <Route
          path="/scholar-dashboard"
          element={
            <ProtectedRoute allowedRole="scholar">
              <Scholardashboard />
            </ProtectedRoute>
          }
        >

          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="academic-records" element={<AcademicRecords />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="fee-payments" element={<FeePayments />} />
          <Route path="courses" element={<Courses />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="settings" element={<Settings />} />

        </Route>

        {/* ================= ADMIN DASHBOARD ================= */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboardLayout />
            </ProtectedRoute>
          }
        >

          <Route index element={<AdminHome />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="students" element={<ManageStudents />} />
          <Route path="teachers" element={<ManageTeachers />} />
          <Route path="courses" element={<ManageCourses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<AdminSettings />} />

        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<First />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;