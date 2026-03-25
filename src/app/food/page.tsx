"use client";

import { useLang } from "@/context/LanguageContext";
import { foodItems, restaurants } from "@/data/food";

export default function FoodPage() {
  const { lang, t } = useLang();

  const safeFoods = foodItems.filter((f) => f.safe);
  const avoidFoods = foodItems.filter((f) => !f.safe);
  const kidFoods = foodItems.filter((f) => f.safe && f.kid_friendly);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {t.food.page_title}
        </h1>
        <p className="text-sm text-gray-500">{t.food.page_subtitle}</p>
      </div>

      {/* Spice tip banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 mb-6">
        <p className="text-sm font-semibold text-amber-800 mb-0.5">
          🌶️ {t.food.spice_tip}
        </p>
        <p className="text-xs text-amber-700">{t.food.spice_tip_detail}</p>
      </div>

      {/* ✅ Safe Foods */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-[#2E7D32] mb-3">
          {t.food.safe_heading}
        </h2>
        <div className="space-y-2">
          {safeFoods.map((food) => (
            <div
              key={food.id}
              className="flex gap-3 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <span className="text-2xl flex-shrink-0">{food.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {lang === "en" ? food.name : food.name_th}
                  </h3>
                  {food.kid_friendly && (
                    <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">
                      👶 Kids
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {lang === "en" ? food.description : food.description_th}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ❌ Avoid Foods */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-[#C62828] mb-3">
          {t.food.avoid_heading}
        </h2>
        <div className="space-y-2">
          {avoidFoods.map((food) => (
            <div
              key={food.id}
              className="flex gap-3 bg-red-50 border border-red-100 rounded-2xl p-4">
              <span className="text-2xl flex-shrink-0">{food.icon}</span>
              <div>
                <h3 className="font-semibold text-red-800 text-sm">
                  {lang === "en" ? food.name : food.name_th}
                </h3>
                <p className="text-xs text-red-600 mt-0.5 leading-relaxed">
                  {lang === "en" ? food.description : food.description_th}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Street food warning */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl px-4 py-3 mb-6">
        <p className="text-sm font-semibold text-yellow-800 mb-0.5">
          {t.food.street_warning}
        </p>
        <p className="text-xs text-yellow-700 leading-relaxed">
          {t.food.street_warning_desc}
        </p>
      </div>

      {/* Kid-friendly section */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.food.kid_heading}
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {kidFoods.map((food) => (
            <div
              key={food.id}
              className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-center gap-2">
              <span className="text-xl">{food.icon}</span>
              <span className="text-xs font-medium text-green-800">
                {lang === "en" ? food.name : food.name_th}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurants */}
      <section>
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.food.restaurant_heading}
        </h2>
        <div className="space-y-3">
          {restaurants.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold text-gray-800 text-sm">
                  {r.name}
                </h3>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex-shrink-0">
                  {lang === "en" ? r.type : r.type_th}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1">
                📍 {lang === "en" ? r.location : r.location_th}
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                {lang === "en" ? r.note : r.note_th}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
