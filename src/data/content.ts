import type {
  DispatchStage,
  DiveChapter,
  FarmStoryBlock,
  MediaAsset,
  ReelShowcaseItem,
} from "@/types/aquatic";

export const HERO_MEDIA: {
  primaryLoop: MediaAsset;
  diveLoop: MediaAsset;
} = {
  primaryLoop: {
    id: "hero-surface",
    imageSrc: "/images/hero/hero-surface-poster.webp",
    posterSrc: "/images/hero/hero-surface-poster.webp",
    videoSrc: "/videos/hero/hero-surface.mp4",
    alt: "Sunlit planted pond surface with ornamental fish at Midhula Farm Hut",
    width: 640,
    height: 1024,
    objectPosition: "50% 48%",
  },
  diveLoop: {
    id: "hero-dark-fins",
    imageSrc: "/images/hero/hero-dark-fins-poster.webp",
    posterSrc: "/images/hero/hero-dark-fins-poster.webp",
    videoSrc: "/videos/hero/hero-dark-fins.mp4",
    alt: "Ornamental fish gliding in dark freshwater depths",
    width: 640,
    height: 1024,
    objectPosition: "50% 50%",
  },
};

export const DIVE_CHAPTERS: DiveChapter[] = [
  {
    index: "01",
    title: "DISCOVER",
    subtitle: "Just beneath the sunlit surface",
    description:
      "Lush aquatic greens, gentle surface ripples, and ornamental fish moving naturally through clear freshwater ponds.",
    depthLabel: "SURFACE · 02M",
    depthMeters: 2,
    accent: "cyan",
    media: {
      id: "dive-01",
      imageSrc: "/images/hero/hero-surface-poster.webp",
      alt: "Freshwater pond surface at Midhula Farm Hut",
      width: 720,
      height: 1152,
      objectPosition: "50% 45%",
    },
  },
  {
    index: "02",
    title: "EXPLORE",
    subtitle: "Living colour in dark freshwater",
    description:
      "HB Red guppies, Calico platies, Electric Blue crayfish, Bloody Mary shrimp, and luminous Veiltail zebras.",
    depthLabel: "MID-WATER · 08M",
    depthMeters: 8,
    accent: "lime",
    media: {
      id: "dive-02",
      imageSrc: "/images/collections/ornamental-fish.webp",
      alt: "Veiltail Zebra ornamental fish in dark water",
      width: 720,
      height: 1139,
      objectPosition: "50% 56%",
    },
  },
  {
    index: "03",
    title: "EXPERIENCE",
    subtitle: "Inside Midhula Farm Hut",
    description:
      "Dedicated breeding tubs, attentive spawning care, and direct live courier preparation from Thrissur, Kerala.",
    depthLabel: "HABITAT · 15M",
    depthMeters: 15,
    accent: "magenta",
    media: {
      id: "dive-03",
      imageSrc: "/images/farm/farm-hatchery.webp",
      alt: "Midhula Farm Hut indoor hatchery tubs",
      width: 720,
      height: 1280,
      objectPosition: "50% 50%",
    },
  },
];

export const FARM_STORY_BLOCKS: FarmStoryBlock[] = [
  {
    id: "farm-facility",
    tag: "THRISSUR FACILITY · NEW FARM",
    title: "Rows of dedicated breeding tubs",
    description:
      "Inside our Thrissur facility, organized indoor tubs and outdoor ponds house distinct ornamental colonies—documented openly from day one.",
    media: {
      id: "farm-hatchery",
      imageSrc: "/images/farm/farm-hatchery.webp",
      posterSrc: "/images/farm/farm-hatchery.webp",
      videoSrc: "/videos/farm/farm-hatchery.mp4",
      alt: "Midhula Farm Hut indoor breeding facility with neon sign",
      width: 600,
      height: 1066,
      objectPosition: "50% 48%",
    },
  },
  {
    id: "farm-spawning",
    tag: "BREEDING & FRY CARE",
    title: "Spawning & rearing up close",
    description:
      "From Blue Acara cichlids tending eggs on submerged leaves to newborn fry and shrimp colonies, daily observation guides every stage.",
    media: {
      id: "farm-breeding",
      imageSrc: "/images/farm/farm-breeding.webp",
      posterSrc: "/images/farm/farm-breeding.webp",
      videoSrc: "/videos/farm/farm-breeding.mp4",
      alt: "Blue Acara cichlids guarding eggs in freshwater habitat",
      width: 600,
      height: 960,
      objectPosition: "50% 55%",
    },
  },
];

export const DISPATCH_STAGES: DispatchStage[] = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Explore recent varieties",
    description:
      "Browse authentic farm reels—from Dark Knight Red Dragon guppies to Electric Blue crayfish and Bloody Mary shrimp.",
    media: {
      id: "stage-discover",
      imageSrc: "/images/farm/journey-discover.webp",
      alt: "Dark Knight Red Dragon guppies at Midhula Farm Hut",
      width: 720,
      height: 1139,
      objectPosition: "50% 55%",
    },
  },
  {
    step: "02",
    title: "ENQUIRE",
    subtitle: "Message directly on WhatsApp",
    description:
      "Connect on +91 8129120437 to check current farm availability and discuss varieties suited to your setup.",
    media: {
      id: "stage-enquire",
      imageSrc: "/images/farm/journey-enquire.webp",
      alt: "Vibrant freshwater platies in clear glass tank",
      width: 720,
      height: 1139,
      objectPosition: "50% 50%",
    },
  },
  {
    step: "03",
    title: "PACKING & DISPATCH",
    subtitle: "Tuesday & Thursday dispatches",
    description:
      "Careful sorting and live fish courier preparation shared directly across our Tuesday & Thursday dispatch updates.",
    media: {
      id: "stage-dispatch",
      imageSrc: "/images/farm/journey-dispatch.webp",
      alt: "Sorting and preparing live ornamental fish at the farm",
      width: 720,
      height: 1139,
      objectPosition: "50% 50%",
    },
  },
];

export const REELS_SHOWCASE: ReelShowcaseItem[] = [
  {
    id: "reel-hb-red",
    code: "Dewd87uRrWd",
    category: "Guppies",
    title: "HB Red Guppy",
    caption: "Half-Black Red tail flare in natural daylight.",
    instagramPostUrl: "https://www.instagram.com/p/Dewd87uRrWd/",
    media: {
      id: "v-hb-red",
      imageSrc: "/images/reels/reel-hb-red.webp",
      posterSrc: "/images/reels/reel-hb-red.webp",
      videoSrc: "/videos/reels/reel-hb-red.mp4",
      alt: "HB Red Guppy Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-red-santa",
    code: "DgNeOFfxxwl",
    category: "Guppies",
    title: "Red Head Santa",
    caption: "Red Head Santa trio gliding in a dark viewing bowl.",
    instagramPostUrl: "https://www.instagram.com/p/DgNeOFfxxwl/",
    media: {
      id: "v-red-santa",
      imageSrc: "/images/reels/reel-red-santa.webp",
      posterSrc: "/images/reels/reel-red-santa.webp",
      videoSrc: "/videos/reels/reel-red-santa.mp4",
      alt: "Red Head Santa Guppy Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-dark-dragon",
    code: "Df7MoKYx6XR",
    category: "Guppies",
    title: "Dark Knight Red Dragon",
    caption: "Juvenile plus-size colony showcase.",
    instagramPostUrl: "https://www.instagram.com/p/Df7MoKYx6XR/",
    media: {
      id: "v-dark-dragon",
      imageSrc: "/images/reels/reel-dark-dragon.webp",
      posterSrc: "/images/reels/reel-dark-dragon.webp",
      videoSrc: "/videos/reels/reel-dark-dragon.mp4",
      alt: "Dark Knight Red Dragon Guppy Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-calico-platy",
    code: "DgVKlN5Rq6l",
    category: "Platies",
    title: "Calico Platy",
    caption: "Vibrant calico patterns among lush aquarium foliage.",
    instagramPostUrl: "https://www.instagram.com/p/DgVKlN5Rq6l/",
    media: {
      id: "v-calico-platy",
      imageSrc: "/images/reels/reel-calico-platy.webp",
      posterSrc: "/images/reels/reel-calico-platy.webp",
      videoSrc: "/videos/reels/reel-calico-platy.mp4",
      alt: "Calico Platy Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-blue-crayfish",
    code: "DgAtEsqR7XL",
    category: "Crayfish",
    title: "Electric Blue Crayfish",
    caption: "Cobalt-blue shells in clear shallow water.",
    instagramPostUrl: "https://www.instagram.com/p/DgAtEsqR7XL/",
    media: {
      id: "v-blue-crayfish",
      imageSrc: "/images/reels/reel-blue-crayfish.webp",
      posterSrc: "/images/reels/reel-blue-crayfish.webp",
      videoSrc: "/videos/reels/reel-blue-crayfish.mp4",
      alt: "Electric Blue Crayfish Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-bloody-shrimp",
    code: "De66yU9xdvf",
    category: "Shrimp",
    title: "Bloody Mary Shrimps",
    caption: "Deep-red freshwater shrimp grazing in farm trays.",
    instagramPostUrl: "https://www.instagram.com/p/De66yU9xdvf/",
    media: {
      id: "v-bloody-shrimp",
      imageSrc: "/images/reels/reel-bloody-shrimp.webp",
      posterSrc: "/images/reels/reel-bloody-shrimp.webp",
      videoSrc: "/videos/reels/reel-bloody-shrimp.mp4",
      alt: "Bloody Mary Shrimps Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-veiltail-zebra",
    code: "DgxWx7pRO2w",
    category: "Ornamental Fish",
    title: "Veiltail Zebra",
    caption: "Glowing neon-yellow & violet veiltail danios.",
    instagramPostUrl: "https://www.instagram.com/p/DgxWx7pRO2w/",
    media: {
      id: "v-veiltail-zebra",
      imageSrc: "/images/reels/reel-veiltail-zebra.webp",
      posterSrc: "/images/reels/reel-veiltail-zebra.webp",
      videoSrc: "/videos/reels/reel-veiltail-zebra.mp4",
      alt: "Veiltail Zebra Reel",
      width: 480,
      height: 854,
    },
  },
  {
    id: "reel-blue-acara",
    code: "DgkjRFkRvFq",
    category: "Cichlids",
    title: "Blue Acara Cichlids",
    caption: "Iridescent cichlid pair hovering above substrate.",
    instagramPostUrl: "https://www.instagram.com/p/DgkjRFkRvFq/",
    media: {
      id: "v-blue-acara",
      imageSrc: "/images/reels/reel-blue-acara.webp",
      posterSrc: "/images/reels/reel-blue-acara.webp",
      videoSrc: "/videos/reels/reel-blue-acara.mp4",
      alt: "Blue Acara Cichlids Reel",
      width: 480,
      height: 854,
    },
  },
];
