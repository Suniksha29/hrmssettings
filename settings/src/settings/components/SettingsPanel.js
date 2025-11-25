// src/settings/components/SettingsPanel.js

import React, { useState } from "react";
import SettingsHeader from "./SettingsHeader";
import { settingsData } from "../data/settingsData";
import hrmsLogo from "../../assets/hrms-logo.png";
import illustration from "../../assets/settings-illustration.png";

export default function SettingsPanel() {
  const [toggles, setToggles] = useState({
    Notification: true,
    "Dark Mode": false,
  });

  const handleToggle = (label) => {
    setToggles((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div className="p-12 grid grid-cols-2 gap-20 bg-white">

      {/* LEFT SIDE */}
      <div>
        <SettingsHeader />

        <div className="space-y-4">
          {settingsData.map((item) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-3 rounded-lg transition 
                ${
                  item.type === "logout"
                    ? "text-red-500 font-semibold"
                    : "hover:bg-gray-200"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{item.icon}</span>
                <span className="text-gray-700 text-base">{item.label}</span>
              </div>

              {/* TOGGLE */}
              {item.type === "toggle" && (
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={toggles[item.label]}
                    onChange={() => handleToggle(item.label)}
                  />

                  <div className="w-12 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-500 transition"></div>

                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-6 transition"></div>
                </label>
              )}

              {/* LINK → Right arrow */}
              {item.type === "link" && (
                <span className="text-gray-400 text-xl">›</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col gap-10">
        {/* HRMS LOGO CARD */}
        <div className="bg-blue-500 rounded-2xl p-8 shadow-lg flex items-center justify-center">
          <img src={hrmsLogo} alt="HRMS Logo" className="w-64" />
        </div>

        {/* Illustration */}
        <div className="bg-indigo-50 rounded-2xl p-8 shadow-md flex items-center justify-center">
          <img src={illustration} alt="Settings Illustration" className="w-80" />
        </div>
      </div>
    </div>
  );
}
