"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-8 mb-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-6 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🇧🇩</span>
              <span className="text-white font-semibold">
                {t.footer.credit}
              </span>
            </div>
            <p className="text-sm text-gray-400">{t.footer.tagline}</p>
          </div>

          <div>
            <h3 className="text-white font-medium text-sm mb-2">
              {t.footer.quick_links}
            </h3>
            <div className="flex flex-col gap-1 text-sm">
              <Link
                href="/emergency"
                className="hover:text-white transition-colors">
                🚨 {t.nav.emergency}
              </Link>
              <Link
                href="/water"
                className="hover:text-white transition-colors">
                💧 {t.nav.water}
              </Link>
              <Link href="/food" className="hover:text-white transition-colors">
                🍛 {t.nav.food}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-xs text-gray-500 text-center">
          For Thai expats & visitors in Bangladesh
        </div>
      </div>
    </footer>
  );
}
