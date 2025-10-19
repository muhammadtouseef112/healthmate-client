import React from "react";
import { Link } from "react-router-dom";
import { FaFileMedicalAlt, FaArrowRight, FaDownload } from "react-icons/fa";

export default function ReportCard({ id, name, date, summary }) {
  return (
    <div className="bg-white/70 backdrop-blur-md border border-white/40 shadow-md rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-green-100 text-green-600 rounded-lg">
            <FaFileMedicalAlt />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">{name}</h4>
            <p className="text-xs text-gray-500">{date}</p>
          </div>
        </div>
        <div className="text-xs text-gray-400 font-medium">#{id}</div>
      </div>

      {/* Summary */}
      <p className="mt-3 text-sm text-gray-700 line-clamp-3 leading-relaxed">
        {summary || "AI summary not available yet."}
      </p>

      {/* Actions */}
      <div className="mt-5 flex justify-between items-center">
        <Link
          to="/summary"
          className="flex items-center gap-1 text-green-600 font-semibold text-sm hover:gap-2 transition-all"
        >
          View Summary <FaArrowRight className="text-xs" />
        </Link>

        <button className="flex items-center gap-2 text-sm bg-green-50 text-green-700 px-3 py-1.5 rounded-md hover:bg-green-100 transition">
          <FaDownload className="text-xs" /> Download
        </button>
      </div>
    </div>
  );
}
