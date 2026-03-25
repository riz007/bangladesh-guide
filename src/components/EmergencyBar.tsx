"use client";

import { useLang } from "@/context/LanguageContext";

export default function EmergencyBar() {
  const { t } = useLang();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#C62828] text-white shadow-lg">
      <div className="max-w-2xl mx-auto flex items-center justify-between px-3 py-2">
        <a
          href="tel:999"
          className="flex-1 flex flex-col items-center justify-center py-1 active:bg-red-900 rounded-lg transition-colors">
          <span className="text-lg">🚔</span>
          <span className="text-xs font-medium">
            {t.emergency_bar.police}
          </span>
          <span className="text-base font-bold leading-none">999</span>
        </a>

        <div className="w-px h-10 bg-red-400 mx-1" />

        <div className="flex-1 flex flex-col items-center justify-center py-1">
          <span className="text-lg">🚨</span>
          <span className="text-xs font-bold uppercase tracking-wider">
            {t.emergency_bar.sos}
          </span>
          <span className="text-xs font-medium opacity-80">Emergency</span>
        </div>

        <div className="w-px h-10 bg-red-400 mx-1" />

        <a
          href="tel:199"
          className="flex-1 flex flex-col items-center justify-center py-1 active:bg-red-900 rounded-lg transition-colors">
          <span className="text-lg">🚑</span>
          <span className="text-xs font-medium">
            {t.emergency_bar.ambulance}
          </span>
          <span className="text-base font-bold leading-none">199</span>
        </a>
      </div>
    </div>
  );
}
