"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import CategoryCard from "@/components/CategoryCard";

const categories = [
  {
    href: "/airlines",
    icon: "✈️",
    titleKey: "airlines",
    descEn: "Airline safety ratings & booking",
    descTh: "คะแนนความปลอดภัยสายการบิน",
    color: "#1565C0",
  },
  {
    href: "/transport",
    icon: "🚌",
    titleKey: "transport",
    descEn: "Pathao, Uber, CNG & buses",
    descTh: "Pathao, Uber, CNG และรถเมล์",
    color: "#6A1B9A",
  },
  {
    href: "/food",
    icon: "🍛",
    titleKey: "food",
    descEn: "What to eat safely in Bangladesh",
    descTh: "อาหารที่กินได้อย่างปลอดภัย",
    color: "#E65100",
  },
  {
    href: "/water",
    icon: "💧",
    titleKey: "water",
    descEn: "Safe water brands & delivery",
    descTh: "น้ำดื่มปลอดภัยและการสั่งซื้อ",
    color: "#0277BD",
  },
  {
    href: "/health",
    icon: "🏥",
    titleKey: "health",
    descEn: "Top hospitals & insurance guide",
    descTh: "โรงพยาบาลชั้นนำและประกันภัย",
    color: "#2E7D32",
  },
  {
    href: "/shopping",
    icon: "🛒",
    titleKey: "shopping",
    descEn: "Supermarkets & Thai ingredients",
    descTh: "ซูเปอร์มาร์เก็ตและวัตถุดิบไทย",
    color: "#558B2F",
  },
  {
    href: "/coxsbazar",
    icon: "🏖️",
    titleKey: "coxsbazar",
    descEn: "World's longest beach guide",
    descTh: "คู่มือชายหาดยาวที่สุดในโลก",
    color: "#00838F",
  },
  {
    href: "/emergency",
    icon: "🚨",
    titleKey: "emergency",
    descEn: "Police 999 | Ambulance 199",
    descTh: "ตำรวจ 999 | รถพยาบาล 199",
    color: "#C62828",
  },
  {
    href: "/safety",
    icon: "🔒",
    titleKey: "safety",
    descEn: "Dhaka safety tips & scam alerts",
    descTh: "เคล็ดลับความปลอดภัยในธากา",
    color: "#4E342E",
  },
];

export default function HomePage() {
  const { lang, t } = useLang();

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Hero Banner */}
      <div
        className="rounded-2xl p-6 mb-6 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #2E7D32 0%, #1B5E20 60%, #C62828 100%)",
        }}>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold leading-tight mb-2">
            {t.home.hero_title}
          </h1>
          <p className="text-sm text-white/85 leading-relaxed">
            {t.home.hero_subtitle}
          </p>
          <Link
            href="/emergency"
            className="inline-flex items-center gap-2 mt-4 bg-[#C62828] hover:bg-red-800 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
            🚨 {lang === "en" ? "Emergency Numbers" : "เบอร์ฉุกเฉิน"}
          </Link>
        </div>
        {/* Decorative */}
        <div className="absolute -right-8 -top-8 text-8xl opacity-10 select-none pointer-events-none">
          🇧🇩
        </div>
      </div>

      {/* Quick tip strip */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6 flex items-start gap-2">
        <span className="text-lg flex-shrink-0">💡</span>
        <p className="text-sm text-amber-800">
          {lang === "en"
            ? 'Always carry bottled water. Say "kom jhal" for less spicy food. Police: 999 | Ambulance: 199'
            : 'พกน้ำขวดเสมอ พูดว่า "คอม จาล" เพื่อขอเผ็ดน้อย ตำรวจ: 999 | รถพยาบาล: 199'}
        </p>
      </div>

      {/* Category Grid */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {t.home.categories}
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.href}
            href={cat.href}
            icon={cat.icon}
            title={t.nav[cat.titleKey as keyof typeof t.nav]}
            description={lang === "en" ? cat.descEn : cat.descTh}
            color={cat.color}
          />
        ))}
      </div>
    </div>
  );
}
