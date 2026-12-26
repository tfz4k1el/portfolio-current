import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Guestbook from "./pages/Guestbook";
import SiteHeader from "./components/SiteHeader";
import Intro from "./components/Intro";

export default function App() {
  return (
    <>
      <div className="app" data-swarm-target>
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Intro />
    </>
  );
}
