export interface EmergencyContact {
  id: number;
  service: string;
  service_th: string;
  number: string;
  icon: string;
  color: string;
  description?: string;
  description_th?: string;
}

export interface Hospital {
  id: number;
  name: string;
  address: string;
  phone: string;
  distance?: string;
}

export interface BanglaPhrase {
  id: number;
  english: string;
  bangla: string;
  pronounce: string;
  thai: string;
}

export const emergencyContacts: EmergencyContact[] = [
  {
    id: 1,
    service: "Police",
    service_th: "ตำรวจ",
    number: "999",
    icon: "🚔",
    color: "#1565C0",
  },
  {
    id: 2,
    service: "Ambulance",
    service_th: "รถพยาบาล",
    number: "199",
    icon: "🚑",
    color: "#C62828",
  },
  {
    id: 3,
    service: "Fire Brigade",
    service_th: "ดับเพลิง",
    number: "199",
    icon: "🔥",
    color: "#E65100",
  },
  {
    id: 4,
    service: "Thai Embassy Dhaka",
    service_th: "สถานทูตไทย ธากา",
    number: "+880-2-55068000",
    icon: "🇹🇭",
    color: "#2E7D32",
    description: "House 56, Road 17, Banani, Dhaka 1213",
    description_th: "บ้านเลขที่ 56 ถนน 17 บานานี ธากา 1213",
  },
  {
    id: 5,
    service: "Pacific Cross Insurance",
    service_th: "Pacific Cross ประกันภัย",
    number: "+662-302-9300",
    icon: "🏥",
    color: "#6A1B9A",
    description: "24/7 Emergency Assistance Line",
    description_th: "สายช่วยเหลือฉุกเฉิน 24 ชั่วโมง",
  },
];

export const nearbyHospitals: Hospital[] = [
  {
    id: 1,
    name: "National Institute of Neurosciences & Hospital",
    address: "Sher-e-Bangla Nagar, Dhaka",
    phone: "+880-2-9128465",
    distance: "~3 km from Mirpur",
  },
  {
    id: 2,
    name: "Ibn Sina Hospital (Mirpur)",
    address: "Mirpur-2, Dhaka",
    phone: "+880-2-8014164",
    distance: "In Mirpur",
  },
  {
    id: 3,
    name: "Square Hospital",
    address: "18/F Bir Uttam Qazi Nuruzzaman Sarak, West Panthapath, Dhaka",
    phone: "+880-2-8159457",
    distance: "~8 km from Mirpur",
  },
];

export const banglaPhrases: BanglaPhrase[] = [
  {
    id: 1,
    english: "Help me!",
    bangla: "আমাকে সাহায্য করুন!",
    pronounce: "Amake shahajjo korun!",
    thai: "ช่วยด้วย!",
  },
  {
    id: 2,
    english: "Call the police!",
    bangla: "পুলিশ ডাকুন!",
    pronounce: "Police dakun!",
    thai: "โทรหาตำรวจ!",
  },
  {
    id: 3,
    english: "I need a doctor",
    bangla: "আমার ডাক্তার দরকার",
    pronounce: "Amar daktar dorkar",
    thai: "ฉันต้องการหมอ",
  },
  {
    id: 4,
    english: "Take me to hospital",
    bangla: "আমাকে হাসপাতালে নিয়ে যান",
    pronounce: "Amake haspatale nie jan",
    thai: "พาฉันไปโรงพยาบาล",
  },
  {
    id: 5,
    english: "I am Thai",
    bangla: "আমি থাই",
    pronounce: "Ami Thai",
    thai: "ฉันเป็นคนไทย",
  },
];
