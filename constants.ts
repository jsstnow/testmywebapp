
export const AGENT_NAME = "ARENA";
export const AGENT_PHONE = "081293465066";
export const AGENT_PHONE_FORMATTED = "0812 9346 5066";
export const WHATSAPP_URL = `https://wa.me/6281293465066?text=Halo%20Arena,%20saya%20tertarik%20dengan%20Bali%20Resort%20Tangerang.%20Boleh%20minta%20brosur%20dan%20pricelistnya?`;

export const THEME = {
  NAVY: "bg-[#002B5B]",
  GOLD: "text-[#D4AF37]",
  GOLD_BG: "bg-[#D4AF37]",
  EARTH: "bg-[#FAF9F6]"
};

export interface UnitType {
  id: string;
  name: string;
  size: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  carport: number;
  mainSpecs: string[];
  techSpecs: string[];
  floorPlans: string[]; // URLs for floor plan images
  image: string;
  badge: string;
  description: string;
}

export const UNITS: UnitType[] = [
  {
    id: "haus-standard",
    name: "Haus Standard",
    size: "LB 70 / LT 60 m²",
    price: "IDR 750jt-an",
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    mainSpecs: ["3 Bedrooms", "3 Bathrooms", "2 Floors", "2200 VA"],
    description: "Hunian ideal untuk keluarga muda yang menginginkan keseimbangan antara kenyamanan dan efisiensi ruang dengan sentuhan arsitektur modern tropis.",
    techSpecs: [
      "Pondasi: Batu Kali",
      "Struktur: Beton Bertulang",
      "Dinding: Bata Merah, Plester, Aci & Cat",
      "Kusen: Aluminium",
      "Lantai: Homogeneous Tile 60x60",
      "Atap: Rangka Baja Ringan & Genteng Metal",
      "Sanitasi: Toto / Setara",
      "Listrik: 2200 VA",
      "Sumber Air: Sumur Bor"
    ],
    floorPlans: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800", // Placeholder Floor 1
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800"  // Placeholder Floor 2
    ],
    image: "/images/haus-standard.jpg?v=2",
    badge: "Smart Choice"
  },
  {
    id: "haus-plus",
    name: "Haus+",
    size: "LB 70 / LT 78 m²",
    price: "IDR 820jt-an",
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    mainSpecs: ["3 Bedrooms", "3 Bathrooms", "2 Floors", "2200 VA"],
    description: "Dilengkapi dengan lahan yang lebih luas, memberikan fleksibilitas ekstra untuk taman pribadi atau pengembangan ruang di masa depan.",
    techSpecs: [
      "Pondasi: Batu Kali",
      "Struktur: Beton Bertulang",
      "Dinding: Bata Merah, Plester, Aci & Cat",
      "Kusen: Aluminium",
      "Lantai: Homogeneous Tile 60x60",
      "Atap: Rangka Baja Ringan & Genteng Metal",
      "Sanitasi: Toto / Setara",
      "Listrik: 2200 VA",
      "Sumber Air: Sumur Bor"
    ],
    floorPlans: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800"
    ],
    image: "/images/haus-plus.jpg?v=2",
    badge: "Extra Land"
  },
  {
    id: "suite-standard",
    name: "Suite Standard",
    size: "LB 80 / LT 66 m²",
    price: "IDR 890jt-an",
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    mainSpecs: ["3 Bedrooms", "3 Bathrooms", "2 Floors", "2200 VA"],
    description: "Definisi kemewahan dalam ruang yang presisi. Menawarkan layout yang lebih lapang untuk gaya hidup eksekutif yang dinamis.",
    techSpecs: [
      "Pondasi: Batu Kali",
      "Struktur: Beton Bertulang",
      "Dinding: Bata Merah, Plester, Aci & Cat",
      "Kusen: Aluminium",
      "Lantai: Homogeneous Tile 60x60",
      "Atap: Rangka Baja Ringan & Genteng Metal",
      "Sanitasi: Toto / Setara",
      "Listrik: 2200 VA",
      "Sumber Air: Sumur Bor"
    ],
    floorPlans: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800"
    ],
    image: "/images/suite-standard.jpg?v=2",
    badge: "Executive Suite"
  },
  {
    id: "suite-corner",
    name: "Suite Corner",
    size: "LB 80 / LT 101-141 m²",
    price: "IDR 1.2M-an",
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    mainSpecs: ["3 Bedrooms", "3 Bathrooms", "2 Floors", "2200 VA"],
    description: "Unit paling prestisius dengan lahan sudut yang sangat luas. Memberikan privasi maksimal dan sirkulasi udara yang luar biasa.",
    techSpecs: [
      "Pondasi: Batu Kali",
      "Struktur: Beton Bertulang",
      "Dinding: Bata Merah, Plester, Aci & Cat",
      "Kusen: Aluminium",
      "Lantai: Homogeneous Tile 60x60",
      "Atap: Rangka Baja Ringan & Genteng Metal",
      "Sanitasi: Toto / Setara",
      "Listrik: 2200 VA",
      "Sumber Air: Sumur Bor"
    ],
    floorPlans: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800"
    ],
    image: "/images/suite-corner.jpg?v=2",
    badge: "Limited Corner"
  }
];
