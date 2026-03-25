'use client'

import { useLang } from '@/context/LanguageContext'

export default function SafetyPage() {
  const { lang } = useLang()

  const generalTips = lang === 'en'
    ? [
        '📵 Avoid displaying expensive phones or jewelry in public',
        '🚕 Use Pathao or Uber — avoid unmarked taxis at night',
        '🏦 Use ATMs inside banks or supermarkets — not street ATMs',
        '👜 Carry a copy of your passport — keep original in hotel safe',
        '🌃 Gulshan and Banani are the safest areas for expats after dark',
        '🚶 Avoid walking alone late at night in Mirpur or Old Dhaka',
      ]
    : [
        '📵 หลีกเลี่ยงการแสดงโทรศัพท์หรือเครื่องประดับราคาแพงในที่สาธารณะ',
        '🚕 ใช้ Pathao หรือ Uber — หลีกเลี่ยงแท็กซี่ไม่มีป้ายตอนกลางคืน',
        '🏦 ใช้ตู้ ATM ในธนาคารหรือซูเปอร์มาร์เก็ต — ไม่ใช่ตู้ริมถนน',
        '👜 พกสำเนาพาสปอร์ต — เก็บต้นฉบับไว้ในตู้เซฟโรงแรม',
        '🌃 กูลชานและบานานีปลอดภัยที่สุดสำหรับชาวต่างชาติตอนกลางคืน',
        '🚶 หลีกเลี่ยงการเดินคนเดียวตอนดึกในมิร์ปูร์หรือธากาเก่า',
      ]

  const neighborhoods = [
    {
      name: 'Gulshan / Banani',
      safety: 'safe' as const,
      note: lang === 'en' ? 'Embassy zone. Most expats live here. Well-lit, restaurants, malls.' : 'เขตสถานทูต ชาวต่างชาติส่วนใหญ่อาศัยอยู่ที่นี่ มีไฟสว่าง ร้านอาหาร ห้างสรรพสินค้า',
    },
    {
      name: 'Dhanmondi',
      safety: 'safe' as const,
      note: lang === 'en' ? 'Residential. Many restaurants and cafes. Generally safe daytime.' : 'ย่านที่พักอาศัย มีร้านอาหารและคาเฟ่มากมาย ปลอดภัยทั่วไปตอนกลางวัน',
    },
    {
      name: 'Mirpur',
      safety: 'caution' as const,
      note: lang === 'en' ? 'Densely populated. Safe in daylight. Be careful at night. Use Pathao.' : 'ประชากรหนาแน่น ปลอดภัยตอนกลางวัน ระวังตอนกลางคืน ใช้ Pathao',
    },
    {
      name: 'Old Dhaka',
      safety: 'caution' as const,
      note: lang === 'en' ? 'Historic but congested. Keep valuables hidden. Go with a local guide.' : 'มีประวัติศาสตร์แต่แออัด ซ่อนของมีค่า ไปกับไกด์ท้องถิ่น',
    },
  ]

  const scams = lang === 'en'
    ? [
        '🚕 "Meter broken" — always use Pathao/Uber or agree fare first',
        '👋 Overly friendly strangers offering tours or gifts — usually a setup',
        '💰 Currency exchange on the street — use bank or official exchange only',
        '📱 Someone asking to use your phone "urgently" — may run away with it',
      ]
    : [
        '🚕 "มิเตอร์เสีย" — ใช้ Pathao/Uber เสมอหรือตกลงราคาก่อน',
        '👋 คนแปลกหน้าที่เป็นมิตรมากเกินไปเสนอทัวร์หรือของขวัญ — มักเป็นกับดัก',
        '💰 แลกเงินบนถนน — ใช้ธนาคารหรือร้านแลกเงินอย่างเป็นทางการเท่านั้น',
        '📱 คนขอยืมโทรศัพท์ "เร่งด่วน" — อาจวิ่งหนีไปกับโทรศัพท์',
      ]

  const safetyColors = {
    safe: { badge: 'bg-green-100 text-green-700', label: lang === 'en' ? '✅ Safe' : '✅ ปลอดภัย' },
    caution: { badge: 'bg-yellow-100 text-yellow-700', label: lang === 'en' ? '⚠️ Caution' : '⚠️ ระวัง' },
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {lang === 'en' ? '🔒 Safety & Security' : '🔒 ความปลอดภัย'}
        </h1>
        <p className="text-sm text-gray-500">
          {lang === 'en' ? 'Stay safe in Dhaka and Bangladesh' : 'อยู่อย่างปลอดภัยในธากาและบังกลาเทศ'}
        </p>
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '💡 General Safety Tips' : '💡 เคล็ดลับความปลอดภัยทั่วไป'}
      </h2>
      <div className="space-y-2 mb-6">
        {generalTips.map((tip, i) => (
          <div key={i} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-700">{tip}</p>
          </div>
        ))}
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🗺️ Neighborhood Safety Guide' : '🗺️ คู่มือความปลอดภัยตามย่าน'}
      </h2>
      <div className="space-y-3 mb-6">
        {neighborhoods.map((n) => {
          const style = safetyColors[n.safety]
          return (
            <div key={n.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-gray-800 text-sm">{n.name}</h3>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.badge}`}>{style.label}</span>
              </div>
              <p className="text-xs text-gray-600">{n.note}</p>
            </div>
          )
        })}
      </div>

      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '⚠️ Common Scams' : '⚠️ กลโกงที่พบบ่อย'}
      </h2>
      <div className="space-y-2 mb-6">
        {scams.map((scam, i) => (
          <div key={i} className="flex gap-2 bg-red-50 border border-red-100 rounded-xl p-3">
            <p className="text-sm text-red-800">{scam}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#2E7D32]/10 border border-[#2E7D32]/20 rounded-2xl p-4">
        <h3 className="font-semibold text-[#2E7D32] text-sm mb-2">
          {lang === 'en' ? '🇹🇭 Thai Embassy Dhaka' : '🇹🇭 สถานทูตไทย ธากา'}
        </h3>
        <p className="text-xs text-gray-700 mb-1">📍 House 56, Road 17, Banani, Dhaka 1213</p>
        <a href="tel:+880255068000" className="inline-flex items-center gap-1 bg-[#2E7D32] text-white text-xs px-3 py-1.5 rounded-full mt-1">
          📞 +880-2-55068000
        </a>
      </div>
    </div>
  )
}
