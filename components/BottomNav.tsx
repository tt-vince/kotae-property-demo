"use client";

import { useState } from "react";

const tabs = [
  { id: "explore", label: "Explore", icon: "explore" },
  { id: "saved", label: "Saved", icon: "favorite" },
  { id: "inbox", label: "Inbox", icon: "chat_bubble" },
  { id: "profile", label: "Profile", icon: "person" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function BottomNav() {
  const [active, setActive] = useState<TabId>("explore");

  return (
    <div className="fixed bottom-0 w-full glass-nav shadow-[0_-4px_10px_rgba(0,0,0,0.03)] flex justify-around items-center py-3 px-2 z-50 md:hidden">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`flex flex-col items-center transition-colors duration-200 ${
              isActive
                ? "text-primary"
                : "text-on-surface-variant opacity-60"
            }`}
            aria-label={tab.label}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontVariationSettings: isActive
                  ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
                  : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
              }}
            >
              {tab.icon}
            </span>
            <span
              className={`text-[10px] mt-1 ${
                isActive ? "font-bold" : "font-medium"
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
