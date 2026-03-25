'use client'

import { useLang } from '@/context/LanguageContext'

export default function TransportPage() {
  const { lang } = useLang()

  const rideApps = [
    {
      name: 'Pathao',
      icon: '🛵',
      type: lang === 'en' ? 'Bike + Car' : 'มอเตอร์ไซค์ + รถยนต์',
      note: lang === 'en' ? 'Most popular in Dhaka. Very affordable. Good for beating traffic.' : 'ยอดนิยมที่สุดในธากา ราคาถูก ดีสำหรับหลีกเลี่ยงการจราจร',
      safe: true,
    },
    {
      name: 'Uber',
      icon: '🚗',
      type: lang === 'en' ? 'Car only' : 'รถยนต์เท่านั้น',
      note: lang === 'en' ? 'International app, familiar interface. Slightly more expensive than Pathao.' : 'แอประดับสากล ใช้งานคุ้นเคย แพงกว่า Pathao เล็กน้อย',
      safe: true,
    },
    {
      name: 'inDrive',
      icon: '🚙',
      type: lang === 'en' ? 'Car — negotiate price' : 'รถยนต์ — ต่อรองราคา',
      note: lang === 'en' ? 'You propose a fare, driver accepts or counters. Good for longer trips.' : 'คุณเสนอราคา คนขับตอบรับหรือเสนอกลับ ดีสำหรับเดินทางไกล',
      safe: true,
    },
  ]

  const tips = lang === 'en'
    ? [
        '🚦 Traffic in Dhaka is heavy — allow extra time for all journeys',
        '💰 Always agree on fare before boarding a CNG/auto-rickshaw',
        '📱 Download Pathao before arriving — it works without a Bangladeshi number',
        '👩 Women: Pathao has a women-only ride option. Use it.',
        '🌙 At night, prefer Uber or Pathao over street CNGs',
        '✈️ Airport to Mirpur: ~45-90 min depending on traffic. Use Uber or Pathao.',
      ]
    : [
        '🚦 การจราจรในธากาหนาแน่นมาก — เผื่อเวลาเพิ่มสำหรับทุกการเดินทาง',
        '💰 ตกลงราคาก่อนขึ้น CNG/รถสามล้อเสมอ',
        '📱 ดาวน์โหลด Pathao ก่อนเดินทาง — ใช้ได้โดยไม่ต้องมีเบอร์บังกลาเทศ',
        '👩 ผู้หญิง: Pathao มีตัวเลือกขับโดยผู้หญิง ใช้ตัวเลือกนี้',
        '🌙 ตอนกลางคืน เลือก Uber หรือ Pathao แทน CNG ริมถนน',
        '✈️ สนามบินไปมิร์ปูร์: ~45-90 นาที ขึ้นอยู่กับการจราจร ใช้ Uber หรือ Pathao',
      ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {lang === 'en' ? '🚌 Transport Guide' : '🚌 คู่มือการเดินทาง'}
        </h1>
        <p className="text-sm text-gray-500">
          {lang === 'en' ? 'Getting around Dhaka safely' : 'การเดินทางในธากาอย่างปลอดภัย'}
        </p>
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '📱 Ride-Hailing Apps' : '📱 แอปเรียกรถ'}
      </h2>
      <div className="space-y-3 mb-6">
        {rideApps.map((app) => (
          <div key={app.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-start gap-3">
              <span className="text-3xl">{app.icon}</span>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-gray-800">{app.name}</h3>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{app.type}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{app.note}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
        <h3 className="font-semibold text-amber-800 text-sm mb-1">
          {lang === 'en' ? '🛺 CNG Auto-Rickshaw' : '🛺 รถ CNG สามล้อ'}
        </h3>
        <p className="text-xs text-amber-700 leading-relaxed">
          {lang === 'en'
            ? 'Green three-wheeled taxis. Cheap but always negotiate fare first. Say the destination and agree on price before getting in. Use meter if available.'
            : 'แท็กซี่สามล้อสีเขียว ราคาถูกแต่ต้องต่อรองราคาก่อนเสมอ บอกปลายทางและตกลงราคาก่อนขึ้น ใช้มิเตอร์ถ้ามี'}
        </p>
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '💡 Safety Tips' : '💡 เคล็ดลับความปลอดภัย'}
      </h2>
      <div className="space-y-2">
        {tips.map((tip, i) => (
          <div key={i} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-700">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
