import React from "react";

export default function FeaturesSection() {
  const features = [
    {
      icon: "📄",
      title: "AI-Powered Reports",
      text: "Upload your medical reports and get a bilingual explanation instantly."
    },
    {
      icon: "❤️",
      title: "Track Your Vitals",
      text: "Add BP, Sugar & Weight manually to monitor your daily health."
    },
    {
      icon: "🔒",
      title: "Safe & Secure",
      text: "All data is encrypted & private — only you can access your reports."
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-10">
          Why Choose HealthMate?
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="card p-6 hover:shadow-md transition">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h4 className="font-semibold text-lg mb-2">{f.title}</h4>
              <p className="text-gray-600 text-sm">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
