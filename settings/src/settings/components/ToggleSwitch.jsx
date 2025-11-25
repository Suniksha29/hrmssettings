import React from "react";

const ToggleSwitch = ({ isOn, onToggle }) => {
  const handleClick = (e) => {
    e.stopPropagation();
    if (onToggle) {
      onToggle();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        isOn ? "bg-blue-600" : "bg-gray-300"
      }`}
      role="switch"
      aria-checked={isOn}
      aria-label={isOn ? "Enabled" : "Disabled"}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
          isOn ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
};

export default ToggleSwitch;

