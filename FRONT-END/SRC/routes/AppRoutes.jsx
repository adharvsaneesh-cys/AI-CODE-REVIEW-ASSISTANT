import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import Profile from "../PAGES/PROFILE.jsx";
import Home from "../PAGES/HOME.jsx";
import Login from "../PAGES/LOGIN.jsx";
import Register from "../PAGES/REGISTER.jsx";
import Dashboard from "../PAGES/DASHBOARD.jsx";
import Review from "../PAGES/REVIEW.jsx";
import History from "../PAGES/HISTORY.jsx";
import Report from "../PAGES/REPORT.jsx";
import Setting from "../PAGES/Setting.jsx";
import SecurityRules from "../PAGES/SecurityRules.jsx";
import Projects from "../PAGES/Projects.jsx";
import SavedFindings from "../PAGES/SavedFindings.jsx";
import SecurityTrends from "../PAGES/SecurityTrends.jsx";
import Security from "../PAGES/Security.jsx";
import NotFound from "../PAGES/NotFound.jsx";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          element={<ProtectedRoute />}
        >
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/review"
            element={<Review />}
          />

          <Route
            path="/history"
            element={<History />}
          />

          <Route
            path="/reports"
            element={<Report />}
          />

          <Route
            path="/rules"
            element={<SecurityRules />}
          />

          <Route
            path="/projects"
            element={<Projects />}
          />

          <Route
            path="/saved-findings"
            element={<SavedFindings />}
          />

          <Route
            path="/security-trends"
            element={<SecurityTrends />}
          />

          <Route
            path="/security"
            element={<Security />}
          />

          <Route
            path="/settings"
            element={<Setting />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />
        </Route>

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </BrowserRouter>
  );
}