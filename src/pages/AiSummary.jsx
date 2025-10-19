import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function AiSummary() {
  const [latest, setLatest] = useState(null);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem("hm_reports") || "[]");
    setLatest(reports[0] || null);
  }, []);

  if (!latest) {
    return (
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1">
          <Navbar title="AI Summary" />
          <div className="p-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold">No report found</h3>
              <p className="text-sm text-gray-500 mt-2">Upload a report first to see AI summary.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const enSummary = latest.summary;
  const urSummary = "Urdu summary (sample): WBC thoda zyada hai, Hb normal hai. Doctor se mashwara karein.";

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar title="AI Summary" />
        <div className="p-6 max-w-4xl">
          <div className="card p-6 flex gap-6">
            <div className="w-1/3">
              <div className="bg-gray-50 p-3 rounded">File</div>
              <div className="mt-3 text-sm text-gray-600">{latest.name}</div>
              <div className="text-xs text-gray-400 mt-1">{latest.date}</div>
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">AI Explanation</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLang("en")}
                    className={`px-3 py-1 rounded ${lang === "en" ? "bg-health-500 text-white" : "bg-gray-100"}`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLang("ur")}
                    className={`px-3 py-1 rounded ${lang === "ur" ? "bg-health-500 text-white" : "bg-gray-100"}`}
                  >
                    Roman Urdu
                  </button>
                </div>
              </div>

              <div className="mt-4 text-gray-700">
                <p>{lang === "en" ? enSummary : urSummary}</p>
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-health-50 rounded">
                  <h4 className="font-semibold mb-2">Questions to Ask Doctor</h4>
                  <ul className="text-sm text-gray-700 list-disc ml-5">
                    <li>Is this value normal for my age?</li>
                    <li>What follow-up tests are needed?</li>
                    <li>Any immediate medicine changes?</li>
                  </ul>
                </div>

                <div className="p-4 bg-health-50 rounded">
                  <h4 className="font-semibold mb-2">Diet Suggestions</h4>
                  <p className="text-sm text-gray-700">Reduce salty snacks. Increase water and fiber-rich foods.</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-4">Disclaimer: AI is for explanation only, not a substitute for medical advice.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
