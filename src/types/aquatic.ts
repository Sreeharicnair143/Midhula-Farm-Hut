export type AccentTone = "magenta" | "lime" | "cyan";

export interface MediaAsset {
  id: string;
  imageSrc: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
  videoSrc?: string;
  posterSrc?: string;
}

export interface DiveChapter {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  depthLabel: string;
  depthMeters: number;
  accent: AccentTone;
  media: MediaAsset;
}

export interface CollectionCategory {
  id: string;
  name: string;
  slug: string;
  editorialTag: string;
  shortDescription: string;
  verifiedVarieties: string[];
  accent: AccentTone;
  layoutSpan: "wide" | "tall" | "standard";
  media: MediaAsset;
  whatsappMessage: string;
}

export interface FarmStoryBlock {
  id: string;
  tag: string;
  title: string;
  description: string;
  media: MediaAsset;
}

export interface DispatchStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  media: MediaAsset;
}

export interface ReelShowcaseItem {
  id: string;
  code: string;
  category: string;
  title: string;
  caption: string;
  instagramPostUrl: string;
  media: MediaAsset;
}
