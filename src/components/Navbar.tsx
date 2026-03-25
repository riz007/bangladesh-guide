"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const pathname = usePathname();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/food", label: t.nav.food },
    { href: "/water", label: t.nav.water },
    { href: "/emergency", label: t.nav.emergency },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#2E7D32] text-white shadow-md">
      <div className="max-w-2xl mx-auto px-4">
        {/* Top row: brand + language toggle */}
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">🇧🇩</span>
            <span className="font-bold text-sm leading-tight">
              Bangladesh
              <br />
              <span className="font-normal text-xs opacity-90">
                Travel Guide
              </span>
            </span>
          </Link>

          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 active:bg-white/40 rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
            aria-label="Toggle language">
            {lang === "en" ? (
              <>
                <span>🇬🇧</span>
                <span>EN</span>
              </>
            ) : (
              <>
                <span>🇹🇭</span>
                <span>TH</span>
              </>
            )}
          </button>
        </div>

        {/* Bottom row: nav links */}
        <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-xs px-3 py-1.5 rounded-full transition-colors ${
                pathname === link.href
                  ? "bg-white text-[#2E7D32] font-semibold"
                  : "text-white/90 hover:bg-white/20"
              }`}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
