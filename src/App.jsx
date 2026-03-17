// src/App.jsx
import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Problems from "./pages/Problems";
import Consultation from "./pages/Consultation";
import Reviews from "./pages/Reviews";
import Testimonials from "./pages/Testimonials";
import SadnessLoadingAnimation from "./pages/SadnessLoadingAnimation";
import Sad from "./pages/Sad";
import Students from "./pages/Students";
import Login from "./pages/Login";
import Anonymous from "./pages/Anonymous";
import Post from "./pages/Post";
import UsersPage from "./pages/UsersPage";
import Msg from "./pages/Msg";
import Profile from "./pages/Profile";

const EmotionWheel = lazy(() => import("./pages/EmotionWheel"));
const Find = lazy(() => import("./pages/Find"));

function AppContent() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/" || location.pathname === "/Login" || location.pathname === "/anonymous"||location.pathname === "/posts"||location.pathname =="/UsersPage"||location.pathname === "/msg"||location.pathname==="/Profile";



  return (
    
    <>
    
      {!hideNavbar && <Navbar />}
      <div className="content">
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/msg" element={<Msg />} />
            <Route path="/problems" element={<Problems />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/SadLoadingAnimation" element={<SadnessLoadingAnimation />} />
            <Route path="/Sad" element={<Sad />} />
            <Route path="/EmotionWheel" element={<EmotionWheel />} />
            <Route path="/Find" element={<Find />} />
            <Route path="/students" element={<Students />} />
            <Route path="/login" element={<Login />} />
            <Route path="/anonymous" element={<Anonymous />} />
            <Route path="/posts" element={<Post/>}/>
              <Route path="/UsersPage" element={<UsersPage/>}/>
              
          </Routes>
        </Suspense>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
