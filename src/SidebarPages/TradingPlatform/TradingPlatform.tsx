"use client";

import { Apple, Smartphone, Monitor, Globe, Play } from "lucide-react";

export default function TradingPlatform() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{
        backgroundImage: "url('./src/assets/TradingPlatformBackground.png')",
      }}
    >
      <div className="p-10 space-y-12 bg-white/70 backdrop-blur-sm flex-1">
        {/* Page Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-blue-500 text-white inline-block px-6 py-2 rounded-lg shadow-md">
            Trading Platform
          </h1>
          <p className="text-gray-700 mt-2 text-lg">
            Download and access from all platforms
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          {/* Illustration Section */}
          <div className="flex-1 flex flex-col items-center">
            <img
              src="../src/assets/platform.png"
              alt="Trading Illustration"
              className="max-w-lg w-full rounded-xl shadow-lg"
            />
            <button className="mt-6 px-8 py-3 bg-indigo-600 text-white font-medium rounded-xl shadow-md hover:bg-indigo-700 transition">
              Get Started
            </button>
          </div>

          {/* Content Section */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-8">
            {/* Headings */}
            <div>
              <h2 className="text-3xl font-bold text-blue-500">
                Your Gateway to Professional-Grade Trading
              </h2>
              <div className="mt-4 space-y-2 text-gray-800 text-lg">
                <p>Seamless trading on smartphone, tablet, or desktop</p>
              </div>
            </div>

            {/* Vertical Cards */}
            <div className="flex flex-col gap-4 w-72">
              <a
                href="#"
                className="flex items-center justify-between bg-white/90 hover:bg-white border rounded-xl p-4 shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <Play className="text-green-500" size={28} />
                  <div>
                    <p className="text-sm text-gray-500">Download From</p>
                    <p className="font-semibold">Play Store</p>
                  </div>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center justify-between bg-white/90 hover:bg-white border rounded-xl p-4 shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <Apple className="text-gray-800" size={28} />
                  <div>
                    <p className="text-sm text-gray-500">Download From</p>
                    <p className="font-semibold">App Store</p>
                  </div>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center justify-between bg-white/90 hover:bg-white border rounded-xl p-4 shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <Monitor className="text-blue-600" size={28} />
                  <div>
                    <p className="text-sm text-gray-500">Download For</p>
                    <p className="font-semibold">Desktop & Mac</p>
                  </div>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center justify-between bg-white/90 hover:bg-white border rounded-xl p-4 shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <Globe className="text-indigo-600" size={28} />
                  <div>
                    <p className="text-sm text-gray-500">Access Via</p>
                    <p className="font-semibold">Web Platform</p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
