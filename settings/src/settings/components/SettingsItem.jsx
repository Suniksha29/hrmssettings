import React from "react";
import ToggleSwitch from "./ToggleSwitch";

const SettingsItem = ({
  icon,
  title,
  hasToggle = false,
  isToggleOn = false,
  onToggle = null,
  onClick = null,
  isLogout = false,
}) => {
  const handleClick = (e) => {
    // Only trigger onClick if it's not a toggle item or if toggle is not clicked
    if (!hasToggle && onClick) {
      onClick(e);
    } else if (hasToggle && !e.target.closest('button')) {
      // If it has toggle but click is not on toggle, trigger onClick
      if (onClick) {
        onClick(e);
      }
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`flex items-center justify-between py-4 px-4 cursor-pointer transition-all duration-200 ${
        isLogout 
          ? "text-red-600 hover:bg-red-50" 
          : "text-gray-800 hover:bg-gray-50"
      } rounded-lg group`}
    >
      <div className="flex items-center gap-4 flex-1">
        <div 
          className={`transition-colors duration-200 ${
            isLogout 
              ? "text-red-600 group-hover:text-red-700" 
              : "text-gray-600 group-hover:text-gray-800"
          }`}
        >
          {icon}
        </div>
        <span 
          className={`text-lg font-medium transition-colors duration-200 ${
            isLogout 
              ? "text-red-600 group-hover:text-red-700" 
              : "text-gray-800 group-hover:text-gray-900"
          }`}
        >
          {title}
        </span>
      </div>
      {hasToggle && (
        <div className="ml-4">
          <ToggleSwitch isOn={isToggleOn} onToggle={onToggle} />
        </div>
      )}
    </div>
  );
};

export default SettingsItem;

