'use client'

import { useLang } from '@/context/LanguageContext'
import BrandLogo from '@/components/BrandLogo'

export default function AirlinesPage() {
  const { lang } = useLang()

  const airlines = [
    {
      name: 'Biman Bangladesh Airlines',
      initials: 'BG',
      bg: '#1B5E20',          // Biman deep green
      stars: 6,
      maxStars: 7,
      verdict: 'safe' as const,
      tagline: lang === 'en' ? 'National carrier of Bangladesh' : 'สายการบินแห่งชาติบังกลาเทศ',
      note: lang === 'en'
        ? 'IATA member. Modern fleet including Boeing 787 Dreamliner. Recommended for international routes.'
        : 'สมาชิก IATA ฝูงบินทันสมัยรวมถึง Boeing 787 Dreamliner แนะนำสำหรับเส้นทางระหว่างประเทศ',
    },
    {
      name: 'Air Astra',
      initials: 'AA',
      bg: '#E65100',          // Astra orange
      stars: 7,
      maxStars: 7,
      verdict: 'safe' as const,
      tagline: lang === 'en' ? 'Newest airline — zero accidents' : 'สายการบินใหม่ — ไม่มีอุบัติเหตุ',
      note: lang === 'en'
        ? 'Brand new ATR 72-600 fleet. Launched 2022. Zero accidents. Best safety record for domestic flights.'
        : 'ฝูงบิน ATR 72-600 ใหม่ทั้งหมด เปิดตัว 2022 ไม่มีอุบัติเหตุ สถิติความปลอดภัยดีที่สุดสำหรับเที่ยวบินภายในประเทศ',
    },
    {
      name: 'Novoair',
      initials: 'NV',
      bg: '#C62828',          // Novoair red
      stars: 3,
      maxStars: 7,
      verdict: 'caution' as const,
      tagline: lang === 'en' ? 'Domestic carrier — older fleet' : 'สายการบินในประเทศ — ฝูงบินเก่ากว่า',
      note: lang === 'en'
        ? 'Generally reliable for domestic routes. Older ATR aircraft. Check reviews before booking.'
        : 'โดยทั่วไปเชื่อถือได้สำหรับเส้นทางภายในประเทศ เครื่องบิน ATR รุ่นเก่ากว่า ตรวจสอบรีวิวก่อนจอง',
    },
    {
      name: 'US-Bangla Airlines',
      initials: 'UB',
      bg: '#1565C0',          // US-Bangla blue
      stars: 3,
      maxStars: 7,
      verdict: 'caution' as const,
      tagline: lang === 'en' ? 'Use with caution' : 'ใช้ด้วยความระมัดระวัง',
      note: lang === 'en'
        ? 'Fatal crash in Kathmandu 2018 (51 deaths). Since restructured. New management. Proceed with caution on domestic routes.'
        : 'เกิดอุบัติเหตุร้ายแรงที่กาฐมาณฑุ ปี 2018 (เสียชีวิต 51 คน) มีการปรับโครงสร้างใหม่ ผู้บริหารใหม่ ใช้ด้วยความระมัดระวัง',
    },
  ]

  const verdictStyle = {
    safe: { bg: 'bg-green-100', text: 'text-green-700', label: lang === 'en' ? '✅ Recommended' : '✅ แนะนำ' },
    caution: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: lang === 'en' ? '⚠️ Caution' : '⚠️ ระวัง' },
  }

  const bookingApps = [
    { name: 'ShareTrip', initials: 'ST', bg: '#00897B', desc: lang === 'en' ? 'Most popular BD travel app' : 'แอปท่องเที่ยวยอดนิยม' },
    { name: 'Shohoz', initials: 'SH', bg: '#F57C00', desc: lang === 'en' ? 'Bus + flight booking' : 'จองรถบัสและเครื่องบิน' },
    { name: 'GoZayaan', initials: 'GZ', bg: '#6A1B9A', desc: lang === 'en' ? 'Flights + hotels' : 'เครื่องบิน + โรงแรม' },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {lang === 'en' ? '✈️ Airline Safety Guide' : '✈️ คู่มือความปลอดภัยสายการบิน'}
        </h1>
        <p className="text-sm text-gray-500">
          {lang === 'en' ? 'Safety ratings for Bangladesh airlines' : 'คะแนนความปลอดภัยสายการบินบังกลาเทศ'}
        </p>
      </div>

      {/* Airline cards */}
      <div className="space-y-4 mb-8">
        {airlines.map((airline) => {
          const style = verdictStyle[airline.verdict]
          return (
            <div key={airline.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex gap-3">
                <BrandLogo initials={airline.initials} bg={airline.bg} size="lg" shape="rounded" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <h3 className="font-bold text-gray-800 text-sm leading-tight">{airline.name}</h3>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${style.bg} ${style.text}`}>
                      {style.label}
                    </span>
                  </div>
                  <p className="text-xs font-medium mb-1.5" style={{ color: airline.bg }}>{airline.tagline}</p>
                  {/* Star rating */}
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {Array.from({ length: airline.maxStars }).map((_, i) => (
                      <span key={i} className={`text-base leading-none ${i < airline.stars ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                    ))}
                    <span className="text-xs text-gray-400 ml-1">{airline.stars}/{airline.maxStars}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{airline.note}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Booking apps */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '📱 Booking Apps' : '📱 แอปจองตั๋ว'}
      </h2>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {bookingApps.map((app) => (
          <div key={app.name} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col items-center text-center gap-2">
            <BrandLogo initials={app.initials} bg={app.bg} size="sm" shape="circle" />
            <div>
              <div className="font-semibold text-gray-800 text-xs">{app.name}</div>
              <div className="text-xs text-gray-500 mt-0.5 leading-tight">{app.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Fare table */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? "💰 Dhaka → Cox's Bazar Fare" : '💰 ราคาตั๋ว ธากา → ค็อกซ์บาซาร์'}
      </h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#2E7D32] text-white">
            <tr>
              <th className="text-left px-4 py-2.5 font-medium">{lang === 'en' ? 'Airline' : 'สายการบิน'}</th>
              <th className="text-left px-4 py-2.5 font-medium">{lang === 'en' ? 'One-way' : 'ทางเดียว'}</th>
              <th className="text-left px-4 py-2.5 font-medium">{lang === 'en' ? 'Duration' : 'เวลาบิน'}</th>
            </tr>
          </thead>
          <tbody>
            {[
              { airline: 'Biman', initials: 'BG', bg: '#1B5E20', price: '3,000–5,000 BDT', duration: '~1h 10m' },
              { airline: 'Air Astra', initials: 'AA', bg: '#E65100', price: '3,500–6,000 BDT', duration: '~1h 10m' },
              { airline: 'Novoair', initials: 'NV', bg: '#C62828', price: '3,000–5,500 BDT', duration: '~1h 10m' },
              { airline: 'US-Bangla', initials: 'UB', bg: '#1565C0', price: '2,500–5,000 BDT', duration: '~1h 10m' },
            ].map((row, i) => (
              <tr key={row.airline} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <BrandLogo initials={row.initials} bg={row.bg} size="sm" shape="rounded" />
                    <span className="font-medium text-gray-800 text-xs">{row.airline}</span>
                  </div>
                </td>
                <td className="px-4 py-2.5 text-gray-600 text-sm">{row.price}</td>
                <td className="px-4 py-2.5 text-gray-500 text-sm">{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
