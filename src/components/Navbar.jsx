import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaHeartbeat } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  // Check login status on load or route change
  useEffect(() => {
    const user = localStorage.getItem("hm_user");
    setIsLoggedIn(!!user);
  }, [location]);

  const navItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Upload Report", path: "/upload" },
    { label: "Vitals", path: "/vitals" },
    { label: "Timeline", path: "/timeline" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm border-b border-white/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to={isLoggedIn ? "/dashboard" : "/"}
          className="flex items-center gap-2 text-2xl font-bold text-green-700 hover:text-green-600 transition"
        >
          <span className="p-2 rounded-full bg-gradient-to-br from-green-500 to-green-600 text-white">
            <FaHeartbeat />
          </span>
          <span className="tracking-tight"><h1>HealthMate</h1></span>
        </Link>

      
        {isLoggedIn ? (
          <>
          
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative text-sm font-medium tracking-wide transition ${
                      active
                        ? "text-green-700"
                        : "text-gray-600 hover:text-green-700"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-green-600 rounded-full transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </Link>
                );
              })}
            </nav>

            
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => {
                  localStorage.removeItem("hm_user");
                  setIsLoggedIn(false);
                  window.location.href = "/";
                }}
                className="border border-red-500 text-red-500 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-red-50 transition"
              >
                Logout
              </button>
            </div>

            
            <button
              className="md:hidden text-green-700 focus:outline-none"
              onClick={() => setOpen(!open)}
              aria-label="Toggle Menu"
            >
              {open ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </>
        ) : (
        
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-2 rounded-md text-sm font-semibold hover:opacity-90 transition"
            >
              Login
            </Link>
          </div>
        )}
      </div>


      {isLoggedIn && open && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-md animate-slideDown">
          <nav className="flex flex-col px-6 py-3 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium py-2 border-b border-gray-100 ${
                  location.pathname === item.path
                    ? "text-green-700"
                    : "text-gray-700 hover:text-green-700"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <button
              onClick={() => {
                localStorage.removeItem("hm_user");
                setIsLoggedIn(false);
                window.location.href = "/";
              }}
              className="mt-3 border border-red-500 text-red-600 px-4 py-2 rounded-md text-sm font-semibold hover:bg-red-50 transition"
            >
              Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
