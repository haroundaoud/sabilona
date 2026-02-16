"use client";

import React, { FormEvent, useState } from "react";

interface ReportData {
  title: string;
  details: string;
}

const ReportSubmissionSection: React.FC = () => {
  const [report, setReport] = useState<ReportData>({ title: "", details: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });

      if (res.ok) {
        alert("✅ Thank you! Your report has been submitted.");
        setReport({ title: "", details: "" });
      } else {
        alert("⚠️ Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("❌ Network or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="report"
      aria-labelledby="report-heading"
      className="py-16 bg-gray-50"
    >
      <h2
        id="report-heading"
        className="text-3xl font-bold text-center mb-8 text-blue-700"
      >
        Submit an Accessibility Report
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto space-y-6 px-4"
      >
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Report Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={report.title}
            onChange={(e) =>
              setReport({ ...report, title: e.target.value })
            }
          />
        </div>

        <div>
          <label
            htmlFor="details"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Report Details <span className="text-red-500">*</span>
          </label>
          <textarea
            id="details"
            rows={5}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={report.details}
            onChange={(e) =>
              setReport({ ...report, details: e.target.value })
            }
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Report"}
        </button>
      </form>
    </section>
  );
};

export default ReportSubmissionSection;
