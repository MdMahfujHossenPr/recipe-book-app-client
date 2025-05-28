import React from "react";

const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold mb-2 text-gray-800">{title}</h2>
      <p className="text-gray-500">{subtitle}</p>
    </div>
  );
};

export default SectionTitle;
