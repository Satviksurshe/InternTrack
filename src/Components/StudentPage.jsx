import React from "react";
import LoginCard from "./LoginCard";

export default function StudentPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-12">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 rounded-full bg-blue-600 text-white mx-auto flex items-center justify-center mb-4">
          🎓
        </div>
        <h1 className="text-3xl font-extrabold">Student Portal</h1>
        <p className="text-slate-600 mt-2">Access your internship dashboard</p>
      </div>
      <LoginCard role="student" />
    </main>
  );
}
