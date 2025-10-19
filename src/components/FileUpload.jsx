import React, { useState } from "react";
import { FaCloudUploadAlt, FaFileAlt, FaCheckCircle } from "react-icons/fa";

export default function FileUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [result, setResult] = useState(null);

  const handleFile = (f) => {
    setFile(f);
    setUploaded(false);
    setProgress(0);
    setResult(null);
  };

  const handleChange = (e) => {
    const f = e.target.files[0];
    if (f) handleFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const submit = () => {
    if (!file) return alert("Select a file first");
    setLoading(true);
    setUploaded(false);
    setProgress(0);

    // fake upload + progress simulation
    let val = 0;
    const interval = setInterval(() => {
      val += 15;
      setProgress(val);
      if (val >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          setUploaded(true);

          const fakeResult = {
            name: file.name,
            date: new Date().toLocaleDateString(),
            summary:
              "Sample AI Summary:\nWBC slightly elevated, Hb normal. Recommend hydration and follow-up in 2 weeks.",
          };

          setResult(fakeResult);
          onUploaded && onUploaded(fakeResult);
        }, 600);
      }
    }, 200);
  };

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white/40 transition-all max-w-2xl mx-auto">
      {/* Drop area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
          dragOver
            ? "border-green-500 bg-green-50"
            : "border-gray-300 hover:border-green-400"
        }`}
      >
        <FaCloudUploadAlt className="text-4xl text-green-500 mx-auto mb-3" />
        <p className="text-sm text-gray-600 mb-1">
          Drop PDF or image here, or click below to select
        </p>
        <label className="inline-block mt-2">
          <input type="file" className="hidden" onChange={handleChange} />
          <span className="px-4 py-2 bg-green-600 text-white rounded-md text-sm cursor-pointer hover:bg-green-700 transition">
            Browse Files
          </span>
        </label>

        {file && (
          <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-700">
            <FaFileAlt className="text-green-600" />
            <span>{file.name}</span>
          </div>
        )}
      </div>

      {/* Progress + Upload Button */}
      <div className="mt-5 flex flex-col sm:flex-row items-center gap-4">
        <button
          onClick={submit}
          disabled={loading}
          className={`flex-1 px-4 py-2.5 rounded-md text-white font-medium transition ${
            loading
              ? "bg-green-400 cursor-not-allowed"
              : "bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90"
          }`}
        >
          {loading ? "Uploading..." : "Upload & Analyze"}
        </button>

        {loading && (
          <div className="w-full sm:w-1/3 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-2 bg-green-500 transition-all duration-200"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        {uploaded && !loading && (
          <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
            <FaCheckCircle /> Uploaded
          </div>
        )}
      </div>

      {/* AI Summary Card */}
      {result && (
        <div className="mt-6 bg-white/80 border border-green-100 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-green-700">
              AI Summary Result
            </h3>
            <span className="text-xs text-gray-500">{result.date}</span>
          </div>
          <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
            {result.summary}
          </div>
        </div>
      )}
    </div>
  );
}
