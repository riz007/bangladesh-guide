export interface FoodItem {
  id: number;
  name: string;
  name_th: string;
  description: string;
  description_th: string;
  safe: boolean;
  kid_friendly: boolean;
  category: "rice" | "bread" | "grilled" | "dessert" | "drink" | "avoid";
  icon: string;
}

export interface Restaurant {
  id: number;
  name: string;
  location: string;
  location_th: string;
  type: string;
  type_th: string;
  note: string;
  note_th: string;
}

export const foodItems: FoodItem[] = [
  // Safe foods
  {
    id: 1,
    name: "Plain White Rice (Bhat)",
    name_th: "ข้าวขาวธรรมดา",
    description: "Staple food. Always freshly cooked. Very safe.",
    description_th: "อาหารหลัก ปรุงสดใหม่เสมอ ปลอดภัยมาก",
    safe: true,
    kid_friendly: true,
    category: "rice",
    icon: "🍚",
  },
  {
    id: 2,
    name: "Dal (Lentil Soup)",
    name_th: "ซุปถั่วดาล",
    description: "Boiled lentils. Mild flavor. Excellent for kids.",
    description_th: "ถั่วต้ม รสชาติอ่อน เหมาะสำหรับเด็กมาก",
    safe: true,
    kid_friendly: true,
    category: "rice",
    icon: "🫘",
  },
  {
    id: 3,
    name: "Roti / Paratha (flatbread)",
    name_th: "โรตี/ปาราธา",
    description: 'Freshly made bread. Ask for "kom tel" (less oil).',
    description_th: 'ขนมปังทำสด ขอ "คอม เทล" (น้ำมันน้อย)',
    safe: true,
    kid_friendly: true,
    category: "bread",
    icon: "🫓",
  },
  {
    id: 4,
    name: "Grilled Chicken / Fish",
    name_th: "ไก่/ปลาย่าง",
    description: 'Well-cooked grilled meat. Ask for "kom jhal" (less spicy).',
    description_th: 'เนื้อย่างที่ปรุงสุกดี ขอ "คอม จาล" (เผ็ดน้อย)',
    safe: true,
    kid_friendly: true,
    category: "grilled",
    icon: "🍗",
  },
  {
    id: 5,
    name: "Egg dishes (Dim Bhaji)",
    name_th: "อาหารจากไข่",
    description: "Fried or boiled eggs. Simple and safe.",
    description_th: "ไข่ดาวหรือต้ม เรียบง่ายและปลอดภัย",
    safe: true,
    kid_friendly: true,
    category: "grilled",
    icon: "🥚",
  },
  {
    id: 6,
    name: "Biryani (from reputable restaurant)",
    name_th: "บิรยานี (ร้านน่าเชื่อถือ)",
    description: "Fragrant rice dish. Choose established restaurants only.",
    description_th: "ข้าวหอมรสชาติดี เลือกร้านที่เชื่อถือได้เท่านั้น",
    safe: true,
    kid_friendly: false,
    category: "rice",
    icon: "🍛",
  },
  {
    id: 7,
    name: "Mishti Doi (sweet yogurt)",
    name_th: "โยเกิร์ตหวาน",
    description: "Sweet fermented yogurt. Popular dessert. Safe from shops.",
    description_th: "โยเกิร์ตหวานหมัก ขนมหวานยอดนิยม ปลอดภัยจากร้าน",
    safe: true,
    kid_friendly: true,
    category: "dessert",
    icon: "🥛",
  },
  {
    id: 8,
    name: "Sealed bottled drinks",
    name_th: "เครื่องดื่มขวดซีล",
    description: "RC Cola, 7UP, Pepsi — check seal is intact before drinking.",
    description_th: "RC Cola, 7UP, Pepsi — ตรวจสอบซีลก่อนดื่มเสมอ",
    safe: true,
    kid_friendly: true,
    category: "drink",
    icon: "🥤",
  },
  // Foods to avoid
  {
    id: 9,
    name: "Raw Salads / Uncooked Vegetables",
    name_th: "สลัดดิบ/ผักดิบ",
    description: "Washed in tap water. High risk of contamination.",
    description_th: "ล้างด้วยน้ำประปา เสี่ยงต่อการปนเปื้อนสูง",
    safe: false,
    kid_friendly: false,
    category: "avoid",
    icon: "🥗",
  },
  {
    id: 10,
    name: "Street Food / Roadside Snacks",
    name_th: "อาหารริมทาง",
    description: "Hygiene is unpredictable. Avoid for first few weeks.",
    description_th: "สุขอนามัยไม่แน่นอน หลีกเลี่ยงในช่วงแรก",
    safe: false,
    kid_friendly: false,
    category: "avoid",
    icon: "🌮",
  },
  {
    id: 11,
    name: "Ice in Drinks",
    name_th: "น้ำแข็งในเครื่องดื่ม",
    description: 'Made from tap water. Always ask for "ice nai" (no ice).',
    description_th: 'ทำจากน้ำประปา ขอ "ไอซ์ নাই" (ไม่ใส่น้ำแข็ง) เสมอ',
    safe: false,
    kid_friendly: false,
    category: "avoid",
    icon: "🧊",
  },
  {
    id: 12,
    name: "Pani Puri / Fuchka",
    name_th: "ปานี ปูรี/ฟุชกา",
    description: "Popular street snack filled with contaminated water.",
    description_th: "ของกินเล่นริมทางยอดนิยม มีน้ำปนเปื้อนอยู่ด้านใน",
    safe: false,
    kid_friendly: false,
    category: "avoid",
    icon: "🍡",
  },
  {
    id: 13,
    name: "Raw Shellfish / Uncooked Seafood",
    name_th: "หอยดิบ/อาหารทะเลดิบ",
    description: "High contamination risk. Only eat fully cooked seafood.",
    description_th: "เสี่ยงปนเปื้อนสูง กินเฉพาะอาหารทะเลที่สุกดีแล้วเท่านั้น",
    safe: false,
    kid_friendly: false,
    category: "avoid",
    icon: "🦐",
  },
];

export const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Kacchi Bhai",
    location: "Multiple locations in Dhaka",
    location_th: "หลายสาขาในธากา",
    type: "Bangladeshi",
    type_th: "อาหารบังกลาเทศ",
    note: "Famous for Kacchi Biryani. Clean, popular, family-friendly.",
    note_th: "ชื่อดังเรื่อง Kacchi Biryani สะอาด ยอดนิยม เหมาะสำหรับครอบครัว",
  },
  {
    id: 2,
    name: "Fakruddin Biriyani",
    location: "Multiple locations, Dhaka",
    location_th: "หลายสาขา ธากา",
    type: "Bangladeshi",
    type_th: "อาหารบังกลาเทศ",
    note: "Legendary Dhaka restaurant. Over 50 years old. Authentic biryani.",
    note_th: "ร้านตำนานในธากา อายุกว่า 50 ปี บิรยานีแท้ดั้งเดิม",
  },
  {
    id: 3,
    name: "Haji Biriyani",
    location: "Old Dhaka, near Chowk Bazar",
    location_th: "ธากาเก่า ใกล้ Chowk Bazar",
    type: "Bangladeshi",
    type_th: "อาหารบังกลาเทศ",
    note: "Historic restaurant, over 100 years old. Famous for beef biryani.",
    note_th: "ร้านอาหารเก่าแก่กว่า 100 ปี ชื่อดังเรื่องบิรยานีเนื้อ",
  },
  {
    id: 4,
    name: "Gulshan Kitchen & Bar",
    location: "Gulshan, Dhaka",
    location_th: "กูลชาน ธากา",
    type: "International / Western",
    type_th: "นานาชาติ/อาหารตะวันตก",
    note: "International menu, expat-friendly, air-conditioned.",
    note_th: "เมนูนานาชาติ เหมาะสำหรับชาวต่างชาติ มีแอร์",
  },
];
