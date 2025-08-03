

import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoggedInScreen from "./components/LoggedInScreen";
import AuthForm from "./components/AuthForm";
import ProfilePage from "./components/ProfilePage";
import AnimatedBackground from "./components/AnimateBackground";

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [contactMethod, setContactMethod] = useState("email");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
    setErrors({});
  };

  const fetchProfile = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setIsLoggedIn(false);
      setUser(null);
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/auth/profile`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Unauthorized");

      const data = await res.json();
      if (data?.name) {
        setUser(data);
        setIsLoggedIn(true);
      } else {
        throw new Error("Invalid data");
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUser(null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 relative overflow-hidden">
      <AnimatedBackground />

      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/home" replace />
            ) : (
              <AuthForm
                isLogin={isLogin}
                toggleForm={toggleForm}
                formData={formData}
                setFormData={setFormData}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                contactMethod={contactMethod}
                setContactMethod={setContactMethod}
                errors={errors}
                setErrors={setErrors}
                onSuccess={() => {
                  fetchProfile();
                  navigate("/home");
                }}
              />
            )
          }
        />

        <Route
          path="/home"
          element={
            isLoggedIn ? (
              <LoggedInScreen onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/profile"
          element={
            isLoggedIn ? (
              <ProfilePage user={user} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;

