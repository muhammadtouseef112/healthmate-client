import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import FileUpload from "../components/FileUpload";
import { useNavigate } from "react-router-dom";

export default function UploadReport() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar title="Upload Report" />
        <div className="p-6 max-w-3xl">
          <h2 className="text-xl font-semibold mb-4">Upload your medical report</h2>
          <p className="text-sm text-gray-500 mb-4">Upload PDF or image. AI summary will be generated (demo).</p>

          <FileUpload
            onUploaded={(result) => {
              // save to localStorage simple list (dummy)
              const list = JSON.parse(localStorage.getItem("hm_reports") || "[]");
              list.unshift({
                id: Date.now(),
                name: result.name,
                date: result.date,
                summary: result.summary
              });
              localStorage.setItem("hm_reports", JSON.stringify(list));
              // redirect to summary showing the latest
              nav("/summary");
            }}
          />
        </div>
      </div>
    </div>
  );
}
