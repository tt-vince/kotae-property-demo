"use client";

import { useState } from "react";

export default function SearchBar() {
  const [location, setLocation] = useState("");

  return (
    <div className="relative max-w-2xl bg-surface-container-lowest p-2 rounded-full shadow-xl flex items-center">
      {/* Location input */}
      <div className="flex-1 flex items-center px-4 md:px-6">
        <span className="material-symbols-outlined text-outline mr-2 md:mr-3 text-xl">
          location_on
        </span>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Where would you like to live?"
          className="w-full border-none focus:ring-0 bg-transparent text-on-surface placeholder:text-outline-variant text-sm outline-none"
        />
      </div>

      {/* Divider */}
      <div className="h-8 w-px bg-outline-variant/30 hidden sm:block" />

      {/* Date selector — hidden on mobile */}
      <div className="flex-1 items-center px-6 hidden sm:flex">
        <span className="material-symbols-outlined text-outline mr-3 text-xl">
          calendar_today
        </span>
        <span className="text-on-surface-variant text-sm">Select dates</span>
      </div>

      {/* Search button */}
      <button className="h-12 w-12 sm:h-auto sm:w-auto sm:px-8 sm:py-3.5 bg-primary text-white rounded-full flex items-center justify-center font-semibold hover:bg-primary-container transition-all text-sm shrink-0">
        <span className="material-symbols-outlined sm:hidden text-xl">
          search
        </span>
        <span className="hidden sm:inline">Search</span>
      </button>
    </div>
  );
}
