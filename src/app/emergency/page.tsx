"use client";

import { useLang } from "@/context/LanguageContext";
import {
  emergencyContacts,
  nearbyHospitals,
  banglaPhrases,
} from "@/data/emergency";

export default function EmergencyPage() {
  const { lang, t } = useLang();

  const mainNumbers = emergencyContacts.filter((c) =>
    ["999", "199"].includes(c.number),
  );
  const otherContacts = emergencyContacts.filter(
    (c) => !["999", "199"].includes(c.number),
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {t.emergency.page_title}
        </h1>
        <p className="text-sm text-gray-500">{t.emergency.page_subtitle}</p>
      </div>

      {/* Main Emergency Numbers — Large tap-to-call */}
      <div className="space-y-3 mb-6">
        {mainNumbers.map((contact) => (
          <a
            key={contact.id}
            href={`tel:${contact.number}`}
            className="flex items-center gap-4 rounded-2xl p-5 text-white shadow-md active:scale-[0.97] transition-all"
            style={{ backgroundColor: contact.color }}>
            <span className="text-4xl">{contact.icon}</span>
            <div className="flex-1">
              <div className="text-sm font-medium opacity-90">
                {lang === "en" ? contact.service : contact.service_th}
              </div>
              <div className="text-4xl font-bold leading-none tracking-wide">
                {contact.number}
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/20 rounded-xl px-3 py-1.5 text-sm font-medium">
                {t.emergency.tap_to_call}
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Other contacts */}
      <div className="space-y-3 mb-6">
        {otherContacts.map((contact) => (
          <a
            key={contact.id}
            href={`tel:${contact.number}`}
            className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 active:bg-gray-50 transition-all">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ backgroundColor: `${contact.color}18` }}>
              {contact.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-800 text-sm">
                {lang === "en" ? contact.service : contact.service_th}
              </div>
              {contact.description && (
                <div className="text-xs text-gray-500 mt-0.5 truncate">
                  {lang === "en" ? contact.description : contact.description_th}
                </div>
              )}
              <div
                className="text-sm font-bold mt-0.5"
                style={{ color: contact.color }}>
                {contact.number}
              </div>
            </div>
            <span className="text-gray-300 text-lg">📞</span>
          </a>
        ))}
      </div>

      {/* Nearby Hospitals */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.emergency.hospitals_heading}
        </h2>
        <div className="space-y-2">
          {nearbyHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {hospital.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {hospital.address}
                  </p>
                  {hospital.distance && (
                    <span className="inline-block mt-1 bg-green-50 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
                      📍 {hospital.distance}
                    </span>
                  )}
                </div>
                <a
                  href={`tel:${hospital.phone}`}
                  className="flex-shrink-0 bg-[#2E7D32] text-white text-xs font-medium px-3 py-1.5 rounded-full">
                  📞 Call
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bangla Phrases */}
      <section>
        <h2 className="text-base font-semibold text-gray-700 mb-3">
          {t.emergency.phrases_heading}
        </h2>
        <div className="space-y-2">
          {banglaPhrases.map((phrase) => (
            <div
              key={phrase.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="font-semibold text-gray-800 text-sm">
                  {phrase.english}
                </span>
                <span className="text-sm text-blue-600">{phrase.thai}</span>
              </div>
              <div className="text-base text-gray-700 mt-1">
                {phrase.bangla}
              </div>
              <div className="text-xs text-gray-400 italic mt-0.5">
                🔊 {phrase.pronounce}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
