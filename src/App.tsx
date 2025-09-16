"use client";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Auth pages
import Login from "./pages/Creationpages/Login";
import CreateAccount from "./pages/Creationpages/CreateAccount";
import Logout from "./pages/Creationpages/Logout";

// Layout with all main CRM routes
import Layouts from "./SidebarPages/Layouts";

export default function App() {
  const isAuthenticated = true; // 🔹 Replace with real authentication logic

  return (
    <Router>
      <Routes>
        {/* Public (no sidebar/topbar) */}
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/logout" element={<Logout />} />

        {/* Protected Layout (CRM system) */}
        {isAuthenticated ? (
          <Route path="/*" element={<Layouts />} />
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
  );
}
