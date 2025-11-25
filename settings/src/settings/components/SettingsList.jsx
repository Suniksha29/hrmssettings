import React, { useState, useEffect } from "react";
import SettingsItem from "./SettingsItem";
import CookieIcon from "./CookieIcon";
import {
  BellIcon,
  SunIcon,
  StarIcon,
  ArrowRightOnRectangleIcon,
  ShareIcon,
  LockClosedIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

const SettingsList = () => {
  // Load saved preferences from localStorage
  const [notificationOn, setNotificationOn] = useState(() => {
    const saved = localStorage.getItem("notificationsEnabled");
    return saved === "true";
  });
  const [darkModeOn, setDarkModeOn] = useState(() => {
    const saved = localStorage.getItem("darkModeEnabled");
    return saved === "true";
  });

  // Apply dark mode on mount if enabled
  useEffect(() => {
    if (darkModeOn) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkModeOn]);

  const handleItemClick = (itemName, e) => {
    e?.stopPropagation();
    
    // Handle different actions based on item name
    switch (itemName) {
      case "Rate App":
        // Open app store or rating page
        alert("Opening app rating page...");
        break;
      case "Share Link":
        // Share functionality
        if (navigator.share) {
          navigator.share({
            title: "HRMS App",
            text: "Check out this HRMS app!",
            url: window.location.href,
          }).catch((err) => console.log("Error sharing:", err));
        } else {
          // Fallback: copy to clipboard
          navigator.clipboard.writeText(window.location.href);
          alert("Link copied to clipboard!");
        }
        break;
      case "Privacy Policy":
        alert("Opening Privacy Policy...");
        // Navigate to privacy policy page
        break;
      case "Terms and Conditions":
        alert("Opening Terms and Conditions...");
        // Navigate to terms page
        break;
      case "Cookies Policy":
        alert("Opening Cookies Policy...");
        // Navigate to cookies policy page
        break;
      case "Contact":
        alert("Opening Contact page...");
        // Navigate to contact page or open email
        break;
      case "Feedback":
        alert("Opening Feedback form...");
        // Navigate to feedback form
        break;
      case "Logout":
        if (window.confirm("Are you sure you want to logout?")) {
          alert("Logging out...");
          // Handle logout logic here
        }
        break;
      default:
        console.log(`${itemName} clicked`);
    }
  };

  const handleNotificationToggle = () => {
    setNotificationOn(!notificationOn);
    // You can add additional logic here, like saving to localStorage
    localStorage.setItem("notificationsEnabled", !notificationOn);
  };

  const handleDarkModeToggle = () => {
    setDarkModeOn(!darkModeOn);
    // You can add dark mode logic here
    localStorage.setItem("darkModeEnabled", !darkModeOn);
    if (!darkModeOn) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const settingsItems = [
    {
      icon: <BellIcon className="w-6 h-6" />,
      title: "Notification",
      hasToggle: true,
      isToggleOn: notificationOn,
      onToggle: handleNotificationToggle,
    },
    {
      icon: <SunIcon className="w-6 h-6" />,
      title: "Dark Mode",
      hasToggle: true,
      isToggleOn: darkModeOn,
      onToggle: handleDarkModeToggle,
    },
    {
      icon: <StarIcon className="w-6 h-6" />,
      title: "Rate App",
      onClick: (e) => handleItemClick("Rate App", e),
    },
    {
      icon: <ShareIcon className="w-6 h-6" />,
      title: "Share Link",
      onClick: (e) => handleItemClick("Share Link", e),
    },
    {
      icon: <LockClosedIcon className="w-6 h-6" />,
      title: "Privacy Policy",
      onClick: (e) => handleItemClick("Privacy Policy", e),
    },
    {
      icon: <DocumentTextIcon className="w-6 h-6" />,
      title: "Terms and Conditions",
      onClick: (e) => handleItemClick("Terms and Conditions", e),
    },
    {
      icon: <CookieIcon className="w-6 h-6" />,
      title: "Cookies Policy",
      onClick: (e) => handleItemClick("Cookies Policy", e),
    },
    {
      icon: <EnvelopeIcon className="w-6 h-6" />,
      title: "Contact",
      onClick: (e) => handleItemClick("Contact", e),
    },
    {
      icon: <ChatBubbleLeftRightIcon className="w-6 h-6" />,
      title: "Feedback",
      onClick: (e) => handleItemClick("Feedback", e),
    },
    {
      icon: <ArrowRightOnRectangleIcon className="w-6 h-6" />,
      title: "Logout",
      isLogout: true,
      onClick: (e) => handleItemClick("Logout", e),
    },
  ];

  return (
    <div className="flex flex-col gap-1 w-full">
      {settingsItems.map((item, index) => (
        <SettingsItem
          key={`${item.title}-${index}`}
          icon={item.icon}
          title={item.title}
          hasToggle={item.hasToggle}
          isToggleOn={item.isToggleOn}
          onToggle={item.onToggle}
          onClick={item.onClick}
          isLogout={item.isLogout}
        />
      ))}
    </div>
  );
};

export default SettingsList;

