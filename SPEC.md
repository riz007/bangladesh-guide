# Bangladesh Travel Guide — SPEC.md
## App for Thai Expats & Tourists visiting Bangladesh

---

## 1. PROJECT OVERVIEW

A mobile-friendly web application designed specifically for **Thai expats, tourists, and foreign visitors** traveling to or living in Bangladesh. The app provides practical, real-world guidance on safety, transport, food, health, shopping, and daily life — with bilingual support in **English and Thai**.

No login required. Fully public. Browse and explore freely.

---

## 2. TARGET USERS

- Thai nationals visiting or living in Bangladesh
- Foreign expats (families with children)
- First-time visitors to Dhaka, Cox's Bazar, and other cities
- People relocating to Mirpur or other Dhaka neighborhoods

---

## 3. TECH STACK

| Layer | Technology | Reason |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | SEO, fast page loads, file-based routing |
| Language | **TypeScript** | Type safety, better DX |
| Styling | **Tailwind CSS** | Rapid mobile-first UI |
| Icons | **Lucide React** | Clean lightweight icons |
| Fonts | **next/font/google** | Optimized Thai (Sarabun) + English (Inter) |
| Images | **next/image** | Auto-optimized images |
| i18n | **React Context + JSON** | Simple EN/TH toggle, no extra library |
| Maps | **Google Maps Embed** | Free iframe embeds, no API key needed |
| Hosting | **Vercel** (free tier) | Built for Next.js, zero-config deploy |
| Auth | None | v1 is fully public |

---

## 4. APP ARCHITECTURE

```
bangladesh-guide/
│
├── public/
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── app/                          # Next.js 14 App Router
│   │   ├── layout.tsx                # Root layout: Navbar + Footer + EmergencyBar
│   │   ├── page.tsx                  # Home (/)
│   │   ├── globals.css               # Tailwind base styles
│   │   │
│   │   ├── airlines/page.tsx         # /airlines
│   │   ├── transport/page.tsx        # /transport
│   │   ├── food/page.tsx             # /food
│   │   ├── water/page.tsx            # /water
│   │   ├── health/page.tsx           # /health
│   │   ├── shopping/page.tsx         # /shopping
│   │   ├── coxsbazar/page.tsx        # /coxsbazar
│   │   ├── safety/page.tsx           # /safety
│   │   └── emergency/page.tsx        # /emergency
│   │
│   ├── components/
│   │   ├── Navbar.tsx                # Top nav + language toggle
│   │   ├── Footer.tsx                # Footer + quick links
│   │   ├── EmergencyBar.tsx          # Fixed bottom SOS bar (always visible)
│   │   ├── CategoryCard.tsx          # Home page grid cards
│   │   ├── TipCard.tsx               # Safety / health tip cards
│   │   ├── AirlineCard.tsx           # Airline safety rating card
│   │   ├── HospitalCard.tsx          # Hospital info card
│   │   ├── SupermarketCard.tsx       # Shopping guide cards
│   │   └── LanguageToggle.tsx        # EN 🇬🇧 / TH 🇹🇭 button
│   │
│   ├── context/
│   │   └── LanguageContext.tsx       # Global EN/TH language state
│   │
│   ├── data/                         # Static TypeScript data files
│   │   ├── airlines.ts
│   │   ├── transport.ts
│   │   ├── food.ts
│   │   ├── health.ts
│   │   ├── water.ts
│   │   ├── shopping.ts
│   │   ├── coxsbazar.ts
│   │   ├── safety.ts
│   │   └── emergency.ts
│   │
│   └── translations/
│       ├── en.ts                     # English UI strings
│       └── th.ts                     # Thai UI strings
│
├── SPEC.md
├── ARCHITECTURE.md
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 5. PAGES & FEATURES

### 5.1 Home Page (`/`)
- Hero banner: "Your Guide to Bangladesh 🇧🇩"
- Language toggle (EN 🇬🇧 / TH 🇹🇭) in Navbar top right
- 3x3 Category grid:
  - ✈️ Airlines | 🚌 Transport | 🍛 Safe Food
  - 💧 Water Safety | 🏥 Health | 🛒 Shopping
  - 🏖️ Cox's Bazar | 🚨 Emergency | 🔒 Safety
- Rotating quick tips banner
- Fixed bottom EmergencyBar: Police 999 | Ambulance 199

### 5.2 Airlines Page (`/airlines`)
- Safety card for each of 4 airlines (star rating + verdict badge)
- Biman Bangladesh ⭐⭐⭐⭐⭐⭐ (6/7) ✅
- Air Astra — newest fleet, zero accidents ✅
- Novoair ⭐⭐⭐ (3/7) ⚠️
- US-Bangla ⭐⭐⭐ (3/7) ⚠️ (2018 fatal crash noted)
- Step-by-step booking guide
- Booking apps: ShareTrip, Shohoz, GoZayaan
- Dhaka → Cox's Bazar fare table

### 5.3 Transport Page (`/transport`)
- Ride apps: Pathao, Uber, inDrive (with descriptions)
- CNG / auto-rickshaw tips
- Bus guide (BRTC)
- Airport info: Hazrat Shahjalal (DAC)
- How to get from airport to Mirpur
- Tips for families and women

### 5.4 Safe Food Page (`/food`) ⭐ Bilingual Priority
- Safe foods table (EN + TH side by side)
- Foods to avoid table (EN + TH)
- Restaurant recommendations Dhaka + Cox's Bazar
- Street food warnings
- Spice tip: "kom jhal" = เผ็ดน้อย = less spicy
- Kid-friendly food section

### 5.5 Water Safety Page (`/water`) ⭐ Bilingual Priority
- ❌ Do NOT drink: WASA tap, rooftop tank, roadside shops
- ✅ Safe: Jar water delivery, sealed bottles, RO filter
- Trusted brands: Mum, Fresh, Jibon, Acme, Pran
- Where to buy in Mirpur
- Chaldal app delivery guide
- Cost comparison table
- Family + kids tips

### 5.6 Health & Hospitals Page (`/health`)
- Top 4 hospitals in Dhaka:
  - Square Hospitals
  - United Hospital
  - Evercare Hospital (formerly Apollo)
  - Ibn Sina Hospital
- Pacific Cross insurance guide:
  - No direct billing in Bangladesh
  - Pay first → claim later process
  - Documents checklist
  - 24/7 emergency hotline reminder
- Traveler's diarrhea prevention tips
- Medicine to bring from Bangkok
- Hepatitis A vaccine note
- Emergency evacuation info

### 5.7 Shopping Page (`/shopping`)
- Supermarket cards: Shwapno, Meena Bazar, Agora, Unimart, Chaldal
- Thai ingredients availability table
- Karwan Bazar fresh market guide
- Shopping without Bangla tips (show phone photos)
- Payment methods: bKash, card, cash

### 5.8 Cox's Bazar Page (`/coxsbazar`)
- How to get there: flights + bus
- Best safe hotels
- Safe beach restaurants
- Things to do
- Beach safety tips
- Best season to visit
- Packing checklist

### 5.9 Safety & Security Page (`/safety`)
- General Dhaka safety tips
- Neighborhood safety guide (Mirpur, Gulshan, Dhanmondi)
- Road safety tips
- Tips for women and children
- Scam awareness
- Flood/cyclone seasonal warnings
- Thai Embassy Dhaka: address + phone

### 5.10 Emergency Page (`/emergency`) ⭐ Most Critical
- Large tap-to-call buttons (mobile friendly):
  - 🚔 Police: 999
  - 🚑 Ambulance: 199
  - 🔥 Fire: 199
- Thai Embassy in Dhaka
- Pacific Cross 24/7 emergency line
- Nearest hospitals to Mirpur
- Basic Bangla emergency phrases

---

## 6. BILINGUAL SYSTEM (EN / TH)

- Toggle button always in Navbar
- React Context stores current language globally
- Food and Water pages are full bilingual (EN + TH columns)
- All navigation, buttons, labels translate
- User preference saved in localStorage
- Default: English

---

## 7. DESIGN GUIDELINES

| Element | Value |
|---|---|
| Primary color | `#2E7D32` (Bangladesh green) |
| Accent color | `#C62828` (Bangladesh red) |
| Background | `#FAFAFA` |
| Card bg | `#FFFFFF` with shadow |
| English font | Inter (next/font/google) |
| Thai font | Sarabun (next/font/google) |
| Border radius | `rounded-2xl` |
| Layout | Mobile-first, max-w-2xl centered on desktop |
| Icons | Emoji + Lucide React |
| Safe badge | Green bg |
| Warning badge | Yellow/orange bg |
| Danger badge | Red bg |

---

## 8. DATA TYPE EXAMPLES

```typescript
// src/data/airlines.ts
export interface Airline {
  id: number
  name: string
  name_th: string
  stars: number
  max_stars: number
  safety_note: string
  safety_note_th: string
  verdict: 'safe' | 'caution' | 'warning'
  website: string
}

// src/data/emergency.ts
export interface EmergencyContact {
  id: number
  service: string
  service_th: string
  number: string
  icon: string
  color: string
}

// src/data/food.ts
export interface FoodItem {
  id: number
  name: string
  name_th: string
  description: string
  description_th: string
  safe: boolean
  kid_friendly: boolean
  category: 'rice' | 'bread' | 'grilled' | 'dessert' | 'drink'
}
```

---

## 9. SEO METADATA

```typescript
// Each page.tsx exports metadata
export const metadata: Metadata = {
  title: 'Bangladesh Travel Guide for Thai Visitors | คู่มือบังกลาเทศ',
  description: 'Safe food, water, hospitals, airlines and travel tips for Thai expats in Bangladesh. คู่มือท่องเที่ยวบังกลาเทศสำหรับคนไทย',
  keywords: 'bangladesh travel guide, dhaka thai expat, cox bazar, bangladesh safety',
}
```

---

## 10. DEVELOPMENT PHASES

### Phase 1 — MVP
- [ ] `npx create-next-app` with TypeScript + Tailwind + App Router
- [ ] Root layout: Navbar + Footer + fixed EmergencyBar
- [ ] LanguageContext (EN/TH)
- [ ] Home page with category grid
- [ ] Emergency page with tap-to-call
- [ ] Water Safety page (bilingual)
- [ ] Safe Food page (bilingual)

### Phase 2
- [ ] Airlines page with star ratings
- [ ] Health & Hospitals page
- [ ] Transport page
- [ ] Shopping page

### Phase 3
- [ ] Safety page
- [ ] Cox's Bazar page
- [ ] SEO metadata on all pages
- [ ] Deploy to Vercel

### Phase 4 (Future v2)
- [ ] PWA / offline mode (next-pwa)
- [ ] Search bar
- [ ] Google Maps embeds
- [ ] Bangla phrasebook for Thai speakers
- [ ] User tips / community section

---

## 11. QUICK START

```bash
# Bootstrap project
npx create-next-app@latest bangladesh-guide \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd bangladesh-guide

# Install dependencies
npm install lucide-react

# Run dev server
npm run dev
# → http://localhost:3000
```

---

## 12. CLAUDE CODE STARTER PROMPT

Paste this into Claude Code to begin:

```
Read SPEC.md and ARCHITECTURE.md first.

Build a Bangladesh Travel Guide using Next.js 14 App Router + TypeScript + Tailwind CSS.

Start with Phase 1:
1. Set up project structure as defined in ARCHITECTURE.md
2. Create LanguageContext for EN/TH toggle (saved to localStorage)
3. Build root layout.tsx with Navbar (language toggle top right) 
   and fixed EmergencyBar at bottom (Police 999 | Ambulance 199)
4. Build Home page with 3x3 category grid
5. Build Emergency page with large tap-to-call number buttons
6. Build Water Safety page — fully bilingual EN/TH
7. Build Safe Food page — fully bilingual EN/TH

Design: mobile-first, Bangladesh flag colors (green #2E7D32, red #C62828),
Thai font Sarabun + English font Inter via next/font/google,
card-based UI with emoji icons, clean and simple.
```

---

*SPEC.md — Bangladesh Travel Guide App*
*Version 2.0 — Next.js 14 + TypeScript + Tailwind CSS*
