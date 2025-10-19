import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaHeartbeat } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-700 via-green-600 to-green-500 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-white/20 rounded-full">
              <FaHeartbeat className="text-white text-xl" />
            </div>
            <h2 className="text-xl font-bold">HealthMate</h2>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            Your AI-powered health companion – helping you track, analyze and
            understand your wellness like never before. 💚
          </p>
        </div>

        <div className="flex flex-col md:items-center">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-white/80 transition">Home</a></li>
            <li><a href="#about" className="hover:text-white/80 transition">About</a></li>
            <li><a href="#services" className="hover:text-white/80 transition">Services</a></li>
            <li><a href="#contact" className="hover:text-white/80 transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Connect with us</h3>
          <p className="text-sm text-white/80 mb-3">
            📞 +92 300 0000000 <br />
            ✉️ hello@healthmate.app
          </p>
          <div className="flex gap-3 text-white/80">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

    
      <div className="border-t border-white/20 text-center py-3 text-xs text-white/80">
        © {new Date().getFullYear()} <span className="font-semibold">HealthMate</span> — Sehat ka Smart Dost 💚
      </div>
    </footer>
  );
}
