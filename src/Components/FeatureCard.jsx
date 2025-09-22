import React from "react";

export default function FeatureCard({ title, desc, icon }) {
  return (
    <div className="flex gap-3 items-start p-3 rounded-md border border-slate-100">
      <div className="w-10 h-10 rounded-md bg-slate-50 flex items-center justify-center">
        {icon === "cap" && <span className="text-indigo-500">🎓</span>}
        {icon === "book" && <span className="text-green-500">📚</span>}
        {icon === "mail" && <span className="text-purple-500">✉️</span>}
        {icon === "pin" && <span className="text-amber-500">📍</span>}
      </div>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-slate-500">{desc}</div>
      </div>
    </div>
  );
}
