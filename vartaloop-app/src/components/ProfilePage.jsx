import React, { useEffect, useState } from "react";
import { UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/");

    fetch(import.meta.env.VITE_API_BASE + "/api/auth/profile", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        if (data?.name) setUser(data);
        else navigate("/");
      })
      .catch((err) => {
        console.error(err);
        navigate("/");
      });
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center text-white">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 max-w-md w-full text-center animate-fade-in">
        <div className="mb-6">
          <UserCircle className="w-20 h-20 text-purple-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white">Profile</h2>
          <p className="text-purple-300">Your account details</p>
        </div>
        <div className="text-left space-y-4 text-white px-6">
          <p>
            <span className="font-semibold text-purple-200">Name:</span>{" "}
            {user.name}
          </p>
          {user.email && (
            <p>
              <span className="font-semibold text-purple-200">Email:</span>{" "}
              {user.email}
            </p>
          )}
          {user.phone && (
            <p>
              <span className="font-semibold text-purple-200">Phone:</span>{" "}
              {user.phone}
            </p>
          )}
        </div>
        <button
          onClick={() => navigate("/home")}
          className="mt-6 w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
