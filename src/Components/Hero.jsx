import React from "react";
import { Link } from "react-router-dom";
import FeatureCard from "./FeatureCard";
import SimpleFeature from "./SimpleFeature";

export default function Hero() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Streamline internship attendance verification
          </h1>
          <p className="mt-4 text-slate-600 max-w-xl">
            Email-driven attendance confirmations, Co-ordinator approvals and
            full audit trails built for colleges and HR teams. Fast to set up,
            secure, and mobile friendly.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              to="/student"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded shadow"
            >
              Student Portal
            </Link>
            <Link
              to="/Co-ordinator"
              className="inline-flex items-center gap-2 border border-slate-200 px-4 py-2 rounded"
            >
              Co-ordinator Portal
            </Link>
          </div>
        </div>
        <aside>
          <div className="bg-white rounded-xl shadow-lg p-6 grid grid-cols-2 gap-4">
            <FeatureCard
              title="Student Flow"
              desc="Simple internship registration + attendance"
              icon="cap"
            />
            <FeatureCard
              title="Co-ordinator Control"
              desc="Approve, monitor and audit student progress"
              icon="book"
            />
            <FeatureCard
              title="HR Verification"
              desc="One-click email confirmations"
              icon="mail"
            />
            <FeatureCard
              title="Location"
              desc="IP-based verification"
              icon="pin"
            />
          </div>
        </aside>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-semibold text-center">Key Features</h3>
          <p className="text-center text-slate-500 mt-2">
            Built with modern web technologies and security best practices
          </p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            <SimpleFeature title="Security" />
            <SimpleFeature title="Audit Logging" />
            <SimpleFeature title="Email Integration" />
            <SimpleFeature title="Location Tracking" />
          </div>
        </div>
      </section>
    </>
  );
}
