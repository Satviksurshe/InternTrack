import React from "react";

export default function SimpleFeature({ title }) {
  return (
    <div className="flex flex-col items-center gap-3 p-6 bg-slate-50 rounded-lg shadow-sm text-center">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border">
        🛡️
      </div>
      <div className="font-medium">{title}</div>
    </div>
  );
}
