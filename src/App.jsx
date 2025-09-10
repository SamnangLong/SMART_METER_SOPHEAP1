import { Routes, Route, Navigate } from "react-router-dom";
import LogingPage from "./page/LoginPage";
import SignPage from "./page/SignUpPage";
// import ForgotPassword from "./auth/ForgotPassword.jsx";
import Dashboard from "./dashboard/Dashboard.jsx";
import ProtectedRoute from "./security/ProtectedRoute";
import useAuth from "./security/RoutPage";
import NetworkReload from "./security/NetworkReload";

function App() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>; // show while Firebase initializes

  return (
    <div className="app">
      <NetworkReload />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LogingPage />} />
        <Route path="/signup" element={<SignPage />} />
        {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}

        {/* Protected dashboard route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<div style={{ padding: 24 }}>Not Found</div>}
        />
      </Routes>
    </div>
  );
}

export default App;
