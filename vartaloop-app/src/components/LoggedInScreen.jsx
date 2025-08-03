

import React from "react";
import { MessageCircle, UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoggedInScreen = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate("/profile");
  };

  const handleStartChatting = () => {
   
    navigate("/profile");
  };

  return (
    <div className="relative z-10 flex items-center justify-center min-h-screen">
      {/* Profile Icon */}
      <div
        className="absolute top-6 left-6 cursor-pointer text-white hover:text-purple-300 transition duration-300"
        onClick={handleViewProfile}
        title="View Profile"
      >
        <UserCircle className="w-8 h-8" />
      </div>

      {/* Logout Icon */}
      <div
        className="absolute top-6 right-6 cursor-pointer text-white hover:text-red-400 transition duration-300"
        onClick={onLogout}
        title="Logout"
      >
        <LogOut className="w-8 h-8" />
      </div>

      {/* Main Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 text-center max-w-md w-full mx-4 animate-fade-in">
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome to Vartaloop!
          </h1>
          <p className="text-purple-200">You have successfully logged in</p>
        </div>

        <div className="space-y-4">
          <div className="bg-white/10 rounded-xl p-4 border border-white/20">
            <h3 className="text-white font-semibold mb-2">
              🎉 Login Successful!
            </h3>
            <p className="text-purple-200 text-sm">
              Get ready to connect with friends and family
            </p>
          </div>

          <button
            onClick={handleStartChatting}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Start Chatting
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoggedInScreen;
