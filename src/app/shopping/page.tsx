'use client'

import { useLang } from '@/context/LanguageContext'
import BrandLogo from '@/components/BrandLogo'

export default function ShoppingPage() {
  const { lang } = useLang()

  const supermarkets = [
    {
      name: 'Shwapno',
      initials: 'SW',
      bg: '#E53935',        // Shwapno red
      tagline: lang === 'en' ? 'Largest supermarket chain' : 'เชนซูเปอร์มาร์เก็ตที่ใหญ่ที่สุด',
      note: lang === 'en'
        ? 'Multiple Mirpur branches. Best for daily essentials, fresh produce and local brands.'
        : 'หลายสาขาในมิร์ปูร์ ดีที่สุดสำหรับของใช้ประจำวัน ผลผลิตสด และแบรนด์ท้องถิ่น',
      locations: 'Mirpur, Dhanmondi, Gulshan, Uttara',
      badge: lang === 'en' ? 'Most branches' : 'สาขามากที่สุด',
      badgeColor: 'bg-red-100 text-red-700',
    },
    {
      name: 'Meena Bazar',
      initials: 'MB',
      bg: '#1565C0',        // Meena blue
      tagline: lang === 'en' ? 'Premium supermarket' : 'ซูเปอร์มาร์เก็ตพรีเมียม',
      note: lang === 'en'
        ? 'Cleaner, better-quality imported goods. Good for packaged Thai and international products.'
        : 'สะอาดกว่า สินค้านำเข้าคุณภาพดีกว่า ดีสำหรับสินค้าบรรจุภัณฑ์ไทยและนานาชาติ',
      locations: 'Gulshan, Banani, Dhanmondi',
      badge: lang === 'en' ? 'Premium' : 'พรีเมียม',
      badgeColor: 'bg-blue-100 text-blue-700',
    },
    {
      name: 'Agora',
      initials: 'AG',
      bg: '#2E7D32',        // Agora green
      tagline: lang === 'en' ? 'Reliable mid-range option' : 'ตัวเลือกระดับกลางที่เชื่อถือได้',
      note: lang === 'en'
        ? 'Good for packaged foods and household items. Consistent quality across branches.'
        : 'ดีสำหรับอาหารบรรจุภัณฑ์และของใช้ในบ้าน คุณภาพสม่ำเสมอทุกสาขา',
      locations: 'Multiple Dhaka locations',
      badge: lang === 'en' ? 'Mid-range' : 'ราคากลาง',
      badgeColor: 'bg-green-100 text-green-700',
    },
    {
      name: 'Unimart',
      initials: 'UM',
      bg: '#4A148C',        // Unimart purple
      tagline: lang === 'en' ? 'Best imported goods' : 'สินค้านำเข้าที่ดีที่สุด',
      note: lang === 'en'
        ? 'Premium imported brands. Best place to find international and Thai products in Dhaka.'
        : 'แบรนด์นำเข้าระดับพรีเมียม ที่ดีที่สุดในการหาสินค้านานาชาติและไทยในธากา',
      locations: 'Gulshan, Uttara',
      badge: lang === 'en' ? 'Best for Thai products' : 'ดีที่สุดสำหรับของไทย',
      badgeColor: 'bg-purple-100 text-purple-700',
    },
    {
      name: 'Chaldal',
      initials: 'CH',
      bg: '#E65100',        // Chaldal orange
      tagline: lang === 'en' ? 'Online grocery delivery' : 'ส่งของชำออนไลน์',
      note: lang === 'en'
        ? 'Fastest grocery delivery in Dhaka (1–2 hours). Order water jars, produce, and essentials without leaving home.'
        : 'ส่งของชำเร็วที่สุดในธากา (1–2 ชั่วโมง) สั่งน้ำแกลลอน ผักผลไม้ และของจำเป็นโดยไม่ต้องออกจากบ้าน',
      locations: 'App delivery — all Dhaka',
      badge: lang === 'en' ? '📱 App only' : '📱 แอปเท่านั้น',
      badgeColor: 'bg-orange-100 text-orange-700',
    },
  ]

  const thaiIngredients = [
    { item: lang === 'en' ? 'Fish sauce (Nam Pla)' : 'น้ำปลา', available: 'yes', where: 'Shwapno, Meena Bazar, Agora' },
    { item: lang === 'en' ? 'Coconut milk' : 'กะทิ', available: 'yes', where: 'All supermarkets' },
    { item: lang === 'en' ? 'Oyster sauce' : 'ซอสหอยนางรม', available: 'yes', where: 'All supermarkets' },
    { item: lang === 'en' ? 'Lemongrass' : 'ตะไคร้', available: 'yes', where: 'Karwan Bazar market' },
    { item: lang === 'en' ? 'Galangal (kha)' : 'ข่า', available: 'yes', where: 'Karwan Bazar' },
    { item: lang === 'en' ? 'Kaffir lime leaves' : 'ใบมะกรูด', available: 'sometimes', where: 'Karwan Bazar' },
    { item: lang === 'en' ? 'Thai jasmine rice' : 'ข้าวหอมมะลิไทย', available: 'sometimes', where: 'Unimart, Meena Bazar' },
    { item: lang === 'en' ? 'Thai chili paste' : 'พริกแกงไทย', available: 'rarely', where: 'Unimart only' },
  ]

  const availabilityStyle = {
    yes: { cls: 'text-green-700 bg-green-50 border border-green-100', label: lang === 'en' ? '✅ Available' : '✅ มี' },
    sometimes: { cls: 'text-yellow-700 bg-yellow-50 border border-yellow-100', label: lang === 'en' ? '⚠️ Sometimes' : '⚠️ บางครั้ง' },
    rarely: { cls: 'text-red-700 bg-red-50 border border-red-100', label: lang === 'en' ? '❌ Rare' : '❌ หายาก' },
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {lang === 'en' ? '🛒 Shopping Guide' : '🛒 คู่มือช้อปปิ้ง'}
        </h1>
        <p className="text-sm text-gray-500">
          {lang === 'en' ? 'Supermarkets, Thai ingredients & payment tips' : 'ซูเปอร์มาร์เก็ต วัตถุดิบไทย และเคล็ดลับการชำระเงิน'}
        </p>
      </div>

      {/* Supermarket cards */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🏪 Supermarkets & Stores' : '🏪 ซูเปอร์มาร์เก็ตและร้านค้า'}
      </h2>
      <div className="space-y-3 mb-6">
        {supermarkets.map((s) => (
          <div key={s.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex gap-3">
              <BrandLogo initials={s.initials} bg={s.bg} size="md" shape="rounded" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <h3 className="font-bold text-gray-800">{s.name}</h3>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.badgeColor}`}>
                    {s.badge}
                  </span>
                </div>
                <p className="text-xs text-[#2E7D32] font-medium mb-1">{s.tagline}</p>
                <p className="text-xs text-gray-600 leading-relaxed mb-1">{s.note}</p>
                <p className="text-xs text-gray-400">📍 {s.locations}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Thai ingredients table */}
      <h2 className="text-base font-semibold text-gray-700 mb-3">
        {lang === 'en' ? '🇹🇭 Thai Ingredients Availability' : '🇹🇭 วัตถุดิบไทยที่หาได้'}
      </h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead className="bg-[#2E7D32] text-white">
            <tr>
              <th className="text-left px-3 py-2.5 font-medium">{lang === 'en' ? 'Ingredient' : 'วัตถุดิบ'}</th>
              <th className="text-left px-3 py-2.5 font-medium">{lang === 'en' ? 'Status' : 'สถานะ'}</th>
              <th className="text-left px-3 py-2.5 font-medium">{lang === 'en' ? 'Where' : 'ที่ไหน'}</th>
            </tr>
          </thead>
          <tbody>
            {thaiIngredients.map((ing, i) => {
              const style = availabilityStyle[ing.available as keyof typeof availabilityStyle]
              return (
                <tr key={ing.item} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-3 py-2.5 text-gray-800 text-sm">{ing.item}</td>
                  <td className="px-3 py-2.5">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.cls}`}>
                      {style.label}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-gray-500">{ing.where}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Payment methods */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
        <h3 className="font-semibold text-blue-800 text-sm mb-3">
          {lang === 'en' ? '💳 Payment Methods' : '💳 วิธีการชำระเงิน'}
        </h3>
        <div className="space-y-2">
          {[
            { icon: '💵', text: lang === 'en' ? 'Cash (BDT) — accepted everywhere' : 'เงินสด (BDT) — ยอมรับทุกที่' },
            { icon: '📱', text: lang === 'en' ? "bKash — Bangladesh's mobile money (most popular)" : 'bKash — เงินมือถือยอดนิยมของบังกลาเทศ' },
            { icon: '💳', text: lang === 'en' ? 'Visa/Mastercard — accepted at Meena Bazar, Unimart, Shwapno' : 'Visa/Mastercard — รับที่ Meena Bazar, Unimart, Shwapno' },
          ].map((p, i) => (
            <div key={i} className="flex gap-2 text-sm text-blue-800">
              <span className="text-base">{p.icon}</span>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
