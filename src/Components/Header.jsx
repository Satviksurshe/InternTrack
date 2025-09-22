import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5L4.2 7 12 3.5 19.8 7 12 9.5zM4 9v6a8 8 0 0016 0V9l-8 4.5L4 9z" />
            </svg>
          </div>
          <div>
            <div className="font-semibold">Interntrack</div>
            <div className="text-xs text-slate-500">
              Attendance & Internship SaaS
            </div>
          </div>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/student" className="text-slate-700">
            Student Login
          </Link>
          <Link
            to="/Co-ordinator"
            className="bg-slate-900 text-white px-3 py-2 rounded-md text-sm"
          >
            Co-ordinator Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
