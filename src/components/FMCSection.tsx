"use client";

import React from "react";

const FMCSection: React.FC = () => {
  return (
    <section
      id="fmc"
      aria-labelledby="fmc-heading"
      className="py-16 bg-white"
    >
      <h2
        id="fmc-heading"
        className="text-3xl font-bold text-center mb-12 text-blue-700"
      >
        Functional Main Components
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {[
          {
            title: "Accessible Map",
            text: "Find wheelchair-friendly places and services verified by our community.",
          },
          {
            title: "Community Reviews",
            text: "Share your experiences and help others find accessible spaces safely.",
          },
          {
            title: "Report & Feedback",
            text: "Report accessibility issues or suggest improvements for local services.",
          },
        ].map((item, index) => (
          <article
            key={index}
            className="p-6 bg-gray-100 rounded-xl shadow-sm hover:shadow-md focus-within:ring-2 focus-within:ring-blue-500"
          >
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FMCSection;
