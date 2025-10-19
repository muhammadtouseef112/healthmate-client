import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadReport from "./pages/UploadReport";
import AiSummary from "./pages/AiSummary";
import AddVitals from "./pages/AddVitals";
import Timeline from "./pages/Timeline";
import Home from "./pages/Home";

/* Fake authentication check using localStorage */
// const PrivateRoute = ({ children }) => {
//   const user = localStorage.getItem("hm_user");
//   return user ? children : <Navigate to="/" replace />;
// };

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login />} />

        {/* Private Routes */}
        <Route
          path="/dashboard"
          element={
            // <PrivateRoute>
              <Dashboard />
            // </PrivateRoute>
          }
        />

        <Route
          path="/upload"
          element={
            // <PrivateRoute>
              <UploadReport />
            // </PrivateRoute>
          }
        />

        <Route
          path="/summary"
          element={
            // <PrivateRoute>
              <AiSummary />
            // </PrivateRoute>
          }
        />

        <Route
          path="/vitals"
          element={
            // <PrivateRoute>
              <AddVitals />
            // </PrivateRoute>
          }
        />

        <Route
          path="/timeline"
          element={
            // <PrivateRoute>
              <Timeline />
            // </PrivateRoute>
          }
        />

        {/* Redirect any unknown path to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
