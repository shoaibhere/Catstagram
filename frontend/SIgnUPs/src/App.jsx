import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import SignUpPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import EmailVerificationPage from "./pages/EmailVerificationPage";
import FloatingShape from "../src/components/floatingShape";
import { useAuthStore } from "./store/authStore";
import LoadingSpinner from "./components/LoadingSpinner";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import UserProfile from "./pages/userProfile";
import CreatePost from "./pages/createPost";
import Friends from "./pages/FriendsList";
import ExploreFriends from "./pages/FriendsExplore";
import ChatPage from "./pages/chat/ChatPage";
import { ChatState, ChatProvider } from "./Context/ChatProvider";
import Requests from "./pages/Requests";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import React, { useState, useEffect } from "react";
import Layout from "./pages/Layout";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = ChatState(); // Get user and loading state from context
  const { isAuthenticated } = useAuthStore(); // Get authentication state from store

  // If user is not authenticated, redirect to the login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user exists but is not verified, redirect to email verification
  if (user && !user.isVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  // If user data is still loading, show a loading message
  // if (loading) {
  //   return <div>Loading user data...</div>;
  // }

  // If user data is not available, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Render children if all conditions are met
  return children;
};
// Redirect Authenticated Users away from login/signup if they are already logged in
const RedirectAuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (isAuthenticated && user.isVerified) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { isCheckingAuth, checkAuth } = useAuthStore();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    // Persist theme in localStorage
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeSwitch = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    checkAuth(); // Perform authentication check
  }, [checkAuth]);

  if (isCheckingAuth) return <LoadingSpinner />; // Show loading spinner while checking auth

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center relative overflow-hidden">
        <FloatingShape
          color="bg-pink-300"
          size="w-64 h-64"
          top="-5%"
          left="10%"
          delay={0}
        />
        <FloatingShape
          color="bg-pink-200"
          size="w-48 h-48"
          top="70%"
          left="80%"
          delay={5}
        />
        <FloatingShape
          color="bg-pink-400"
          size="w-32 h-32"
          top="40%"
          left="10%"
          delay={2}
        />

        <Routes>
          {/* Protected Home Route */}{" "}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout theme={theme} onThemeSwitch={handleThemeSwitch}>
                  <Home />
                </Layout>
              </ProtectedRoute>
            }
          />
          {/* Signup and Login Routes */}
          <Route
            path="/signup"
            element={
              <RedirectAuthenticatedUser>
                <SignUpPage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/login"
            element={
              <RedirectAuthenticatedUser>
                <LoginPage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/change-password"
            element={
              <RedirectAuthenticatedUser>
                <ChangePasswordPage />
              </RedirectAuthenticatedUser>
            }
          />
          {/* Email Verification */}
          <Route path="/verify-email" element={<EmailVerificationPage />} />
          {/* Password Reset Routes */}
          <Route
            path="/forgot-password"
            element={
              <RedirectAuthenticatedUser>
                <ForgotPasswordPage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/reset-password/:token"
            element={
              <RedirectAuthenticatedUser>
                <ResetPasswordPage />
              </RedirectAuthenticatedUser>
            }
          />
          {/* Profile Page */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }
          />
          {/* Create Post Page */}
          <Route
            path="/create-post"
            element={
              <ProtectedRoute>
                <CreatePost />
              </ProtectedRoute>
            }
          />
          {/* Friends Page */}
          <Route
            path="/friends"
            element={
              <ProtectedRoute>
                <Friends />
              </ProtectedRoute>
            }
          />
          {/* Explore Friends Page */}
          <Route
            path="/explore-friends"
            element={
              <ProtectedRoute>
                <ExploreFriends />
              </ProtectedRoute>
            }
          />
          <Route
            path="/friend-requests"
            element={
              <ProtectedRoute>
                <Requests />
              </ProtectedRoute>
            }
          />
          {/* Chat Page */}
          <Route
            path="/chat"
            element={
              <ChatProvider>
                <ProtectedRoute>
                  <ChatPage />
                </ProtectedRoute>
              </ChatProvider>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
