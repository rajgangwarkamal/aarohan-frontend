import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MentorLogin from "./pages/MentorLogin.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import AiChat from "./pages/AiChat.jsx";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/mentor-login" element={<MentorLogin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ai" element={<AiChat />} />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);
