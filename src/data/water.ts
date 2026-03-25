export interface WaterBrand {
  id: number;
  name: string;
  type: string;
  type_th: string;
  note: string;
  note_th: string;
  recommended: boolean;
}

export interface WaterCost {
  id: number;
  option: string;
  option_th: string;
  cost: string;
  cost_th: string;
  rating: "best" | "good" | "ok";
}

export const waterBrands: WaterBrand[] = [
  {
    id: 1,
    name: "Mum",
    type: "Bottled / Jar",
    type_th: "ขวด/แกลลอน",
    note: "Most popular, widely available",
    note_th: "ยอดนิยมที่สุด หาซื้อได้ทุกที่",
    recommended: true,
  },
  {
    id: 2,
    name: "Fresh",
    type: "Bottled / Jar",
    type_th: "ขวด/แกลลอน",
    note: "Good quality, affordable",
    note_th: "คุณภาพดี ราคาเหมาะสม",
    recommended: true,
  },
  {
    id: 3,
    name: "Jibon",
    type: "Bottled",
    type_th: "ขวด",
    note: "Reliable brand, common in restaurants",
    note_th: "แบรนด์น่าเชื่อถือ พบบ่อยในร้านอาหาร",
    recommended: true,
  },
  {
    id: 4,
    name: "Acme",
    type: "Bottled / Jar",
    type_th: "ขวด/แกลลอน",
    note: "Premium quality",
    note_th: "คุณภาพระดับพรีเมียม",
    recommended: true,
  },
  {
    id: 5,
    name: "Pran",
    type: "Bottled",
    type_th: "ขวด",
    note: "Large brand, trusted nationwide",
    note_th: "แบรนด์ใหญ่ เชื่อถือได้ทั่วประเทศ",
    recommended: true,
  },
];

export const waterCosts: WaterCost[] = [
  {
    id: 1,
    option: "20L Jar Delivery",
    option_th: "น้ำแกลลอน 20L ส่งบ้าน",
    cost: "~80-100 BDT/jar",
    cost_th: "~80-100 บาทบังกลาเทศ/แกลลอน",
    rating: "best",
  },
  {
    id: 2,
    option: "1.5L Sealed Bottle",
    option_th: "น้ำขวด 1.5L ซีล",
    cost: "~25-35 BDT/bottle",
    cost_th: "~25-35 บาทบังกลาเทศ/ขวด",
    rating: "good",
  },
  {
    id: 3,
    option: "RO Filter (home)",
    option_th: "เครื่องกรอง RO ที่บ้าน",
    cost: "~8,000-15,000 BDT one-time",
    cost_th: "~8,000-15,000 บาทบังกลาเทศ ครั้งเดียว",
    rating: "best",
  },
  {
    id: 4,
    option: "Small 500ml Bottle",
    option_th: "น้ำขวดเล็ก 500ml",
    cost: "~15-20 BDT/bottle",
    cost_th: "~15-20 บาทบังกลาเทศ/ขวด",
    rating: "ok",
  },
];
