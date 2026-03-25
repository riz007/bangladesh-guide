const en = {
  nav: {
    home: "Home",
    airlines: "Airlines",
    food: "Safe Food",
    water: "Water Safety",
    health: "Health",
    shopping: "Shopping",
    safety: "Safety",
    emergency: "Emergency",
    coxsbazar: "Cox's Bazar",
    transport: "Transport",
  },
  home: {
    hero_title: "Your Guide to Bangladesh 🇧🇩",
    hero_subtitle: "Essential guide for Thai visitors & expats",
    emergency_strip: "🚨 Emergency: Police 999 | Ambulance 199",
    categories: "Browse Categories",
  },
  water: {
    page_title: "Water Safety",
    page_subtitle: "What to drink — and what to avoid",
    danger_heading: "❌ Do NOT Drink These",
    wasa_title: "WASA Tap Water",
    wasa_desc:
      "Contains bacteria and sediment. Never drink directly. Safe only for washing.",
    rooftop_title: "Building Rooftop Tank",
    rooftop_desc:
      "Tanks collect bacteria over time. Use for bathing only, never drinking.",
    roadside_title: "Roadside Water Shops",
    roadside_desc: "Quality cannot be verified. Avoid even if it looks clean.",
    safe_heading: "✅ Safe Options",
    jar_title: "Jar Water Delivery",
    jar_desc:
      "Order via Chaldal app. 20L jars delivered to your door. Most popular option.",
    bottle_title: "Sealed Bottled Water",
    bottle_desc:
      "Always check the seal is intact. Trusted brands: Mum, Fresh, Jibon, Acme, Pran.",
    ro_title: "RO Filter at Home",
    ro_desc:
      "Reverse osmosis filter removes all contaminants. One-time investment, safest long-term.",
    brands_heading: "🏷️ Trusted Water Brands",
    chaldal_heading: "📦 Order via Chaldal App",
    chaldal_desc:
      "Chaldal is Bangladesh's largest grocery delivery app. Download it to order 20L water jars, sealed bottles, and groceries delivered in 1-2 hours.",
    cost_heading: "💰 Cost Comparison",
    tips_heading: "👨‍👩‍👧 Family Tips",
    tip1: "Always give children bottled or filtered water — never tap water.",
    tip2: "When eating out, ask for bottled water and check the seal before drinking.",
    tip3: "Brush teeth with bottled water during the first month until your body adjusts.",
    tip4: "Boiling WASA water makes it safer but does not remove heavy metals.",
  },
  food: {
    page_title: "Safe Food Guide",
    page_subtitle: "What to eat safely in Bangladesh",
    safe_heading: "✅ Safe to Eat",
    avoid_heading: "❌ Avoid These",
    spice_tip: 'Say "kom jhal" (কম ঝাল) to ask for less spicy food',
    spice_tip_detail:
      '"Kom jhal" = เผ็ดน้อย = less spicy. Very useful when ordering at restaurants!',
    kid_heading: "👶 Kid-Friendly Options",
    restaurant_heading: "🍽️ Recommended Restaurants",
    street_warning: "⚠️ Street Food Warning",
    street_warning_desc:
      "Avoid street food for the first few weeks. Your stomach needs time to adjust. When ready, stick to freshly cooked hot items only.",
  },
  emergency: {
    page_title: "Emergency Contacts",
    page_subtitle: "Tap any number to call immediately",
    tap_to_call: "Tap to Call",
    police: "Police",
    ambulance: "Ambulance",
    fire: "Fire Brigade",
    embassy: "Thai Embassy Dhaka",
    embassy_number: "+880-2-55068000",
    pacific_cross: "Pacific Cross Insurance",
    pacific_cross_desc: "24/7 Emergency Assistance",
    hospitals_heading: "🏥 Nearest Hospitals (Mirpur)",
    phrases_heading: "🗣️ Emergency Bangla Phrases",
    help: "Help me!",
    help_bangla: "আমাকে সাহায্য করুন!",
    help_pronounce: "Amake shahajjo korun!",
    hospital: "Take me to hospital",
    hospital_bangla: "আমাকে হাসপাতালে নিয়ে যান",
    hospital_pronounce: "Amake haspatale nie jan!",
    doctor: "I need a doctor",
    doctor_bangla: "আমার ডাক্তার দরকার",
    doctor_pronounce: "Amar daktar dorkar!",
  },
  emergency_bar: {
    police: "Police",
    ambulance: "Ambulance",
    sos: "SOS",
  },
  footer: {
    tagline: "Helping Thai visitors stay safe in Bangladesh",
    quick_links: "Quick Links",
    credit: "Bangladesh Travel Guide",
  },
} as const;

export default en;
export type Translations = typeof en;
