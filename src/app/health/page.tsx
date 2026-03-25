'use client'

import { useLang } from '@/context/LanguageContext'
import BrandLogo from '@/components/BrandLogo'

export default function HealthPage() {
  const { lang } = useLang()

  const hospitals = [
    {
      name: 'Square Hospitals',
      initials: 'SQ',
      bg: '#0D47A1',          // Square blue
      area: 'West Panthapath, Dhaka',
      phone: '+880-2-8159457',
      tagline: lang === 'en' ? 'Top private hospital' : 'โรงพยาบาลเอกชนอันดับ 1',
      note: lang === 'en'
        ? 'International-standard care. English-speaking staff. Strong cardiology and oncology departments.'
        : 'การดูแลมาตรฐานสากล พนักงานพูดภาษาอังกฤษได้ แผนกโรคหัวใจและมะเร็งที่แข็งแกร่ง',
      badge: lang === 'en' ? '⭐ Top rated' : '⭐ อันดับ 1',
      badgeColor: 'bg-blue-100 text-blue-700',
    },
    {
      name: 'United Hospital',
      initials: 'UH',
      bg: '#1B5E20',          // United dark green
      area: 'Gulshan 2, Dhaka',
      phone: '+880-2-8836000',
      tagline: lang === 'en' ? 'Best for expat families' : 'ดีที่สุดสำหรับครอบครัวต่างชาติ',
      note: lang === 'en'
        ? 'Modern facilities and dedicated international patient services. Emergency 24/7. Great ICU.'
        : 'สิ่งอำนวยความสะดวกทันสมัยและบริการผู้ป่วยต่างชาติโดยเฉพาะ ฉุกเฉิน 24/7 ICU ที่ยอดเยี่ยม',
      badge: lang === 'en' ? '🌍 Expat-friendly' : '🌍 เหมาะชาวต่างชาติ',
      badgeColor: 'bg-green-100 text-green-700',
    },
    {
      name: 'Evercare Hospital',
      initials: 'EC',
      bg: '#006064',          // Evercare teal
      area: 'Bashundhara R/A, Dhaka',
      phone: '+880-2-8431000',
      tagline: lang === 'en' ? 'Largest private hospital' : 'โรงพยาบาลเอกชนที่ใหญ่ที่สุด',
      note: lang === 'en'
        ? 'Formerly Apollo. Over 30 specialist departments. Air ambulance available. High-end facilities.'
        : 'เดิมชื่อ Apollo มีแผนกผู้เชี่ยวชาญกว่า 30 แผนก มีรถพยาบาลอากาศ สิ่งอำนวยความสะดวกระดับไฮเอนด์',
      badge: lang === 'en' ? '🚁 Air ambulance' : '🚁 รถพยาบาลอากาศ',
      badgeColor: 'bg-teal-100 text-teal-700',
    },
    {
      name: 'Ibn Sina Hospital',
      initials: 'IS',
      bg: '#6A1B9A',          // Ibn Sina purple
      area: 'Mirpur-2, Dhaka (multiple branches)',
      phone: '+880-2-8014164',
      tagline: lang === 'en' ? 'Closest major hospital to Mirpur' : 'โรงพยาบาลหลักที่ใกล้มิร์ปูร์ที่สุด',
      note: lang === 'en'
        ? 'Good local hospital with affordable rates. Multiple branches across Dhaka. Convenient for Mirpur residents.'
        : 'โรงพยาบาลท้องถิ่นที่ดีราคาเหมาะสม หลายสาขาทั่วธากา สะดวกสำหรับผู้อยู่อาศัยในมิร์ปูร์',
      badge: lang === 'en' ? '📍 In Mirpur' : '📍 ในมิร์ปูร์',
      badgeColor: 'bg-purple-100 text-purple-700',
    },
  ]

  const insuranceTips = lang === 'en'
    ? [
        { icon: '💳', tip: 'Bangladesh has NO direct billing with Pacific Cross — pay first, claim later' },
        { icon: '📄', tip: 'Always get: original receipt, doctor\'s report, diagnosis letter, prescription' },
        { icon: '📸', tip: 'Photograph all documents before leaving the hospital' },
        { icon: '☎️', tip: 'Call Pacific Cross 24/7 hotline BEFORE any treatment if possible: +662-302-9300' },
        { icon: '💰', tip: 'Keep all cash receipts — even small pharmacy bills are reimbursable' },
      ]
    : [
        { icon: '💳', tip: 'บังกลาเทศไม่มีการเรียกเก็บตรงกับ Pacific Cross — จ่ายก่อน เบิกทีหลัง' },
        { icon: '📄', tip: 'ต้องมีเสมอ: ใบเสร็จต้นฉบับ รายงานแพทย์ จดหมายวินิจฉัย ใบสั่งยา' },
        { icon: '📸', tip: 'ถ่ายรูปเอกสารทั้งหมดก่อนออกจากโรงพยาบาล' },
        { icon: '☎️', tip: 'โทรหา Pacific Cross สายด่วน 24/7 ก่อนรับการรักษา: +662-302-9300' },
        { icon: '💰', tip: 'เก็บใบเสร็จเงินสดทั้งหมด — แม้แต่ใบร้านยาเล็กๆ ก็เบิกได้' },
      ]

  const medicines = lang === 'en'
    ? ['ORS (oral rehydration salts)', 'Imodium (anti-diarrhea)', 'Paracetamol', 'Antihistamine', 'DEET mosquito repellent', 'Sunscreen SPF 50+', 'Betadine antiseptic', 'Insect bite cream']
    : ['ORS (เกลือแร่)', 'ยาหยุดท้องเสีย', 'พาราเซตามอล', 'ยาแก้แพ้', 'ยากันยุง DEET', 'ครีมกันแดด SPF 50+', 'เบตาดีน', 'ยาทาแผลยุงกัด']

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {lang === 'en' ? '🏥 Health & Hospitals' : '🏥 สุขภาพและโรงพยาบาล'}
        </h1>
        <p className="text-sm text-gray-500">
          {lang === 'en' ? 'Top hospitals in Dhaka & insurance guide' : 'โรงพยาบาลชั้นนำในธากาและคู่มือประกัน'}
        </p>
      </div>

      {/* Hospital cards */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🏥 Top Hospitals in Dhaka' : '🏥 โรงพยาบาลชั้นนำในธากา'}
      </h2>
      <div className="space-y-3 mb-6">
        {hospitals.map((h) => (
          <div key={h.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex gap-3">
              <BrandLogo initials={h.initials} bg={h.bg} size="md" shape="rounded" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <h3 className="font-bold text-gray-800 text-sm">{h.name}</h3>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${h.badgeColor}`}>
                    {h.badge}
                  </span>
                </div>
                <p className="text-xs font-medium mb-1" style={{ color: h.bg }}>{h.tagline}</p>
                <p className="text-xs text-gray-500 mb-1">📍 {h.area}</p>
                <p className="text-xs text-gray-600 leading-relaxed mb-2">{h.note}</p>
                <a
                  href={`tel:${h.phone}`}
                  className="inline-flex items-center gap-1.5 bg-[#2E7D32] text-white text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  📞 {h.phone}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pacific Cross insurance */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🛡️ Pacific Cross Insurance Guide' : '🛡️ คู่มือ Pacific Cross ประกันภัย'}
      </h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        {/* Header with logo */}
        <div className="flex items-center gap-3 px-4 py-3 bg-purple-50 border-b border-purple-100">
          <BrandLogo initials="PC" bg="#6A1B9A" size="sm" shape="rounded" />
          <div>
            <div className="font-bold text-purple-900 text-sm">Pacific Cross</div>
            <div className="text-xs text-purple-600">
              {lang === 'en' ? '24/7 Emergency: +662-302-9300' : 'ฉุกเฉิน 24/7: +662-302-9300'}
            </div>
          </div>
          <a
            href="tel:+6623029300"
            className="ml-auto flex-shrink-0 bg-purple-700 text-white text-xs px-3 py-1.5 rounded-full font-medium"
          >
            📞 {lang === 'en' ? 'Call' : 'โทร'}
          </a>
        </div>
        <div className="p-4 space-y-2.5">
          {insuranceTips.map((item, i) => (
            <div key={i} className="flex gap-2.5">
              <span className="text-base flex-shrink-0">{item.icon}</span>
              <p className="text-sm text-gray-700 leading-relaxed">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Medicine checklist */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '💊 Bring from Bangkok' : '💊 พกมาจากกรุงเทพ'}
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {medicines.map((med, i) => (
          <div key={i} className="bg-blue-50 border border-blue-100 rounded-xl p-2.5 flex items-center gap-2">
            <span className="text-base">💊</span>
            <span className="text-xs text-blue-800 font-medium leading-tight">{med}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
