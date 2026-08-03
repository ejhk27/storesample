import type { Currency } from "@/types/catalog";

export const storeConfig = {
  placeholder: true,
  name: "ATELIER 961",
  shortName: "A961",
  description: "An independent fashion catalog from Beirut.",
  phone: "+961 00 000 000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "96100000000",
  email: "studio@example.com",
  address: "Beirut, Lebanon — placeholder address",
  mapsUrl: "https://maps.google.com/",
  openingHours: "By appointment — placeholder schedule",
  socials: { instagram: "https://instagram.com/", facebook: "https://facebook.com/" },
  defaultCurrency: (process.env.DEFAULT_CURRENCY ?? "USD") as Currency,
  currencies: ["USD", "LBP"] as Currency[],
  defaultLocale: "en",
  locales: ["en", "ar", "fr"] as const,
  deliveryRegions: ["Beirut", "Mount Lebanon", "North", "South", "Bekaa", "Other"],
  pickup: { enabled: true, label: "Studio pickup (placeholder)" },
  newsletter: { enabled: true, heading: "Field notes from the studio" },
  announcement: { enabled: true, text: "Delivery available across Lebanon." },
  colors: { paper: "#f2eee5", ink: "#12110f", accent: "#c74b2a" },
} as const;
