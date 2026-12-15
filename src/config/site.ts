export const SITE_CONFIG = {
  name: "Midhula Farm Hut",
  tagline: "Beyond the Surface. A World of Aquatic Life.",
  description:
    "Explore ornamental fish, aquatic creatures and the world of Midhula Farm Hut, Thrissur, Kerala.",
  location: "Thrissur, Kerala, India",
  whatsappNumber: "918129120437",
  whatsappDisplay: "+91 8129120437",
  defaultWhatsappMessage:
    "Hello Midhula Farm Hut! I would like to enquire about your available fish collection.",
  instagramHandle: "@midhula_farm_hut",
  instagramUrl: "https://www.instagram.com/midhula_farm_hut/",
  // Editable Instagram profile stats
  instagramStats: {
    followers: "28.8K+",
    posts: "1,578",
    label: "Aquatic Enthusiasts on Instagram",
  },
  navLinks: [
    { label: "Journey", href: "#journey" },
    { label: "Collection", href: "#collection" },
    { label: "Farm", href: "#farm" },
    { label: "Community", href: "#community" },
  ],
} as const;

export function buildWhatsAppUrl(category?: string): string {
  const message = category
    ? `Hello Midhula Farm Hut! I would like to enquire about your available ${category} collection.`
    : SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
