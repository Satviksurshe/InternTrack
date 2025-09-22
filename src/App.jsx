import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import StudentPage from "./Components/StudentPage";
import CordinatorPage from "./Components/Coordinator";

function Landing() {
  return (
    <div>
      <Hero />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Header />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/student" element={<StudentPage />} />
          <Route path="/Co-ordinator" element={<CordinatorPage />} />
        </Routes>
      </div>
    </Router>
  );
}
