'use client'

import { useLang } from '@/context/LanguageContext'

export default function CoxsBazarPage() {
  const { lang } = useLang()

  const transport = [
    { mode: lang === 'en' ? '✈️ Flight (fastest)' : '✈️ เครื่องบิน (เร็วที่สุด)', time: '~1h 10m', cost: '3,000–6,000 BDT', note: lang === 'en' ? 'Book via ShareTrip or GoZayaan' : 'จองผ่าน ShareTrip หรือ GoZayaan' },
    { mode: lang === 'en' ? '🚌 AC Bus' : '🚌 รถบัสแอร์', time: '~8–10h', cost: '800–1,500 BDT', note: lang === 'en' ? 'Hanif, Shyamoli, Green Line — depart Dhaka evening' : 'Hanif, Shyamoli, Green Line — ออกจากธากาช่วงเย็น' },
  ]

  const hotels = [
    { name: 'Long Beach Hotel', stars: 4, note: lang === 'en' ? 'Good location, sea view, family-friendly' : 'ทำเลดี วิวทะเล เหมาะสำหรับครอบครัว' },
    { name: 'Ocean Paradise Hotel', stars: 4, note: lang === 'en' ? 'Beachfront. Popular with expat families.' : 'ติดชายหาด ยอดนิยมกับครอบครัวชาวต่างชาติ' },
    { name: 'The Cox Today', stars: 4, note: lang === 'en' ? 'Modern hotel, good pool, safe area' : 'โรงแรมทันสมัย สระว่ายน้ำดี พื้นที่ปลอดภัย' },
    { name: 'Sayeman Heritage', stars: 5, note: lang === 'en' ? 'Best hotel in Cox\'s Bazar. Splurge-worthy.' : 'โรงแรมที่ดีที่สุดในค็อกซ์บาซาร์ คุ้มค่า' },
  ]

  const beachTips = lang === 'en'
    ? [
        '🌊 Strong currents — always swim in designated areas only',
        '🏖️ Best beach stretch: Laboni Beach to Kolatoli Beach',
        '🕌 Dress modestly near beach markets — this is a conservative area',
        '📷 Ask permission before photographing locals',
        '🌅 Best season: November to March (dry, cooler weather)',
        '🌧️ Avoid June–September (monsoon, rough seas)',
        '🍽️ Safe restaurants: Jhaubon restaurant, hotel restaurants only',
      ]
    : [
        '🌊 กระแสน้ำแรง — ว่ายน้ำเฉพาะในพื้นที่กำหนดเท่านั้น',
        '🏖️ ชายหาดที่ดีที่สุด: จาก Laboni Beach ถึง Kolatoli Beach',
        '🕌 แต่งกายสุภาพเรียบร้อยใกล้ตลาดริมชายหาด — พื้นที่อนุรักษ์นิยม',
        '📷 ขอก่อนถ่ายรูปคนท้องถิ่น',
        '🌅 ฤดูกาลที่ดีที่สุด: พฤศจิกายน – มีนาคม (แห้ง อากาศเย็นกว่า)',
        '🌧️ หลีกเลี่ยง มิถุนายน–กันยายน (ฤดูมรสุม ทะเลมีคลื่นแรง)',
        '🍽️ ร้านอาหารปลอดภัย: Jhaubon restaurant, ร้านในโรงแรมเท่านั้น',
      ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {lang === 'en' ? "🏖️ Cox's Bazar Guide" : '🏖️ คู่มือค็อกซ์บาซาร์'}
        </h1>
        <p className="text-sm text-gray-500">
          {lang === 'en' ? "World's longest natural sea beach (120km)" : 'ชายหาดธรรมชาติที่ยาวที่สุดในโลก (120 กม.)'}
        </p>
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🚌 How to Get There' : '🚌 วิธีเดินทางไป'}
      </h2>
      <div className="space-y-3 mb-6">
        {transport.map((t) => (
          <div key={t.mode} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-bold text-gray-800 text-sm">{t.mode}</h3>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex-shrink-0">{t.time}</span>
            </div>
            <p className="text-xs text-gray-500 mb-0.5">💰 {t.cost}</p>
            <p className="text-xs text-gray-600">{t.note}</p>
          </div>
        ))}
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🏨 Recommended Hotels' : '🏨 โรงแรมแนะนำ'}
      </h2>
      <div className="space-y-2 mb-6">
        {hotels.map((h) => (
          <div key={h.name} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <h3 className="font-semibold text-gray-800 text-sm">{h.name}</h3>
              <span className="text-yellow-400 text-xs">{'★'.repeat(h.stars)}</span>
            </div>
            <p className="text-xs text-gray-600">{h.note}</p>
          </div>
        ))}
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🌊 Beach Safety & Tips' : '🌊 ความปลอดภัยบนชายหาดและเคล็ดลับ'}
      </h2>
      <div className="space-y-2">
        {beachTips.map((tip, i) => (
          <div key={i} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-700">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
