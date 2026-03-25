"use client";

import { useLang } from "@/context/LanguageContext";
import { waterBrands, waterCosts } from "@/data/water";

const dangerItems = [
  { key: "wasa", icon: "🚰" },
  { key: "rooftop", icon: "🏗️" },
  { key: "roadside", icon: "🛵" },
] as const;

const safeOptions = [
  { key: "jar", icon: "🪣" },
  { key: "bottle", icon: "💧" },
  { key: "ro", icon: "🔬" },
] as const;

export default function WaterPage() {
  const { lang, t } = useLang();

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {t.water.page_title}
        </h1>
        <p className="text-sm text-gray-500">{t.water.page_subtitle}</p>
      </div>

      {/* Bilingual notice */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-6 flex gap-2">
        <span>🇬🇧 🇹🇭</span>
        <p className="text-xs text-blue-700">
          {lang === "en"
            ? "This page is shown in English. Toggle TH in the top-right for Thai."
            : "หน้านี้แสดงเป็นภาษาไทย สลับเป็น EN ที่มุมขวาบนสำหรับภาษาอังกฤษ"}
        </p>
      </div>

      {/* ❌ Danger section */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-[#C62828] mb-3">
          {t.water.danger_heading}
        </h2>
        <div className="space-y-3">
          {dangerItems.map((item) => {
            const titleKey = `${item.key}_title` as keyof typeof t.water;
            const descKey = `${item.key}_desc` as keyof typeof t.water;
            return (
              <div
                key={item.key}
                className="flex gap-3 bg-red-50 border border-red-100 rounded-2xl p-4">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-red-800 text-sm">
                    {t.water[titleKey]}
                  </h3>
                  <p className="text-xs text-red-600 mt-0.5 leading-relaxed">
                    {t.water[descKey]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ✅ Safe section */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-[#2E7D32] mb-3">
          {t.water.safe_heading}
        </h2>
        <div className="space-y-3">
          {safeOptions.map((item) => {
            const titleKey = `${item.key}_title` as keyof typeof t.water;
            const descKey = `${item.key}_desc` as keyof typeof t.water;
            return (
              <div
                key={item.key}
                className="flex gap-3 bg-green-50 border border-green-100 rounded-2xl p-4">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-green-800 text-sm">
                    {t.water[titleKey]}
                  </h3>
                  <p className="text-xs text-green-700 mt-0.5 leading-relaxed">
                    {t.water[descKey]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand table */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.water.brands_heading}
        </h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#2E7D32] text-white">
              <tr>
                <th className="text-left px-4 py-2 font-medium">Brand</th>
                <th className="text-left px-4 py-2 font-medium">
                  {lang === "en" ? "Type" : "ประเภท"}
                </th>
                <th className="text-left px-4 py-2 font-medium">
                  {lang === "en" ? "Notes" : "หมายเหตุ"}
                </th>
              </tr>
            </thead>
            <tbody>
              {waterBrands.map((brand, i) => (
                <tr
                  key={brand.id}
                  className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-2.5 font-semibold text-gray-800">
                    {brand.name}
                  </td>
                  <td className="px-4 py-2.5 text-gray-600">
                    {lang === "en" ? brand.type : brand.type_th}
                  </td>
                  <td className="px-4 py-2.5 text-gray-500 text-xs">
                    {lang === "en" ? brand.note : brand.note_th}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Chaldal Guide */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.water.chaldal_heading}
        </h2>
        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
          <p className="text-sm text-orange-800 leading-relaxed">
            {t.water.chaldal_desc}
          </p>
          <div className="mt-3 flex gap-2">
            <span className="bg-white border border-orange-200 text-orange-700 text-xs px-3 py-1.5 rounded-full font-medium">
              📱 Chaldal App
            </span>
            <span className="bg-white border border-orange-200 text-orange-700 text-xs px-3 py-1.5 rounded-full font-medium">
              🕐 1-2 hour delivery
            </span>
          </div>
        </div>
      </section>

      {/* Cost comparison */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.water.cost_heading}
        </h2>
        <div className="space-y-2">
          {waterCosts.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.rating === "best"
                      ? "bg-green-500"
                      : item.rating === "good"
                        ? "bg-blue-400"
                        : "bg-gray-400"
                  }`}
                />
                <span className="text-sm text-gray-700">
                  {lang === "en" ? item.option : item.option_th}
                </span>
              </div>
              <span className="text-xs font-medium text-gray-600">
                {lang === "en" ? item.cost : item.cost_th}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Family tips */}
      <section>
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.water.tips_heading}
        </h2>
        <div className="space-y-2">
          {[t.water.tip1, t.water.tip2, t.water.tip3, t.water.tip4].map(
            (tip, i) => (
              <div
                key={i}
                className="flex gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                <span className="text-[#2E7D32] font-bold text-sm flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
