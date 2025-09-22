import React from "react";
import { Link } from "react-router-dom";

export default function LoginCard({ role }) {
  const isCoordinator = role === "Coordinator";
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl p-6 shadow-xl mt-8">
      <h2 className="text-2xl font-bold">Sign In</h2>
      <p className="text-slate-500 mt-1">
        Enter your credentials to access your account
      </p>
      <form className="mt-6 space-y-4">
        <label className="block">
          <div className="text-sm font-medium text-slate-700">Email</div>
          <input
            className="w-full border border-slate-200 rounded px-3 py-2 mt-1"
            placeholder={
              isCoordinator
                ? "Co-ordinator@university.edu"
                : "your.email@university.edu"
            }
          />
        </label>
        <label className="block">
          <div className="text-sm font-medium text-slate-700">Password</div>
          <input
            type="password"
            className="w-full border border-slate-200 rounded px-3 py-2 mt-1"
            placeholder="Enter your password"
          />
        </label>
        <button
          className={`w-full py-3 rounded ${
            isCoordinator
              ? "bg-emerald-600 text-white"
              : "bg-slate-900 text-white"
          }`}
        >
          Sign In
        </button>
      </form>
      <div className="mt-6 text-center text-sm text-slate-600">
        {isCoordinator ? (
          <>
            Are you a student?{" "}
            <Link to="/student" className="text-indigo-600">
              Sign in here
            </Link>
            <br />
            New Co-ordinator?{" "}
            <a className="text-indigo-600">Create an account</a>
          </>
        ) : (
          <>
            Are you a Co-ordinator?{" "}
            <Link to="/Co-ordinator" className="text-indigo-600">
              Sign in here
            </Link>
            <br />
            New student? <a className="text-indigo-600">Create an account</a>
          </>
        )}
      </div>
    </div>
  );
}
