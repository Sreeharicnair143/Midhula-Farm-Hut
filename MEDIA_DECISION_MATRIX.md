# Media Decision Matrix — `midhula_farm_hut_posts/`

All 29 Reels (`720×1280` vertical H.264) were inventoried and visually inspected across 3 extracted sample frames per video before selecting the cleanest, sharpest moments without motion blur or heavy text overlays. Bottom watermark band (`~10–11%`) was cleanly cropped on still/preview assets while preserving native `9:16` framing on vertical Reels.

## 1. Hero & Scroll-Dive Ambient Loops (`public/videos/hero/`)
| Slot | Source Reel | Caption Context | Format & Size | Reasoning |
|---|---|---|---|---|
| Hero Surface Backdrop | `DgfY3-mxufM` | `Feeding Time` | `hero-surface.mp4` (`1.52 MB`, 4.5s, muted) + `hero-surface-poster.webp` (`89.0 KB`) | Sunlit planted pond surface with clear water ripples and swimming fish—matches "Beyond the Surface" narrative. |
| Scroll-Dive Midwater | `De150zRRC_j` | Golden flowing-fin fish | `hero-dark-fins.mp4` (`1.21 MB`, 5s, muted) + `hero-dark-fins-poster.webp` (`68.4 KB`) | Ultra-dark water background blends seamlessly with `#090D10` WebGL canvas as camera descends. |

## 2. Editorial Collection Panels (`public/images/collections/` + Desktop Hover `public/videos/previews/`)
| Category | Primary Still (`.webp`) | Source Reel | Desktop Hover Clip (`.mp4`, `preload="none"`) | Reasoning |
|---|---|---|---|---|
| **Guppies** | `guppies.webp` (`34.5 KB`) | `Dewd87uRrWd` (`HB RED`) | `guppies-preview.mp4` (`0.12 MB`, `Dewd87uRrWd` HB Red) | Sharpest single-specimen side profile seamlessly coming alive on hover/scroll. |
| **Platies** | `platies.webp` (`46.3 KB`) | `DgVKlN5Rq6l` (`Calico platy`) | `platies-preview.mp4` (`0.42 MB`, `DgVKlN5Rq6l`) | Crisp underwater macro with vivid orange/black calico markings. |
| **Ornamental Fish** | `ornamental-fish.webp` (`69.1 KB`) | `DgxWx7pRO2w` (`#vailtailzebra`) | `ornamental-fish-preview.mp4` (`0.49 MB`, `DgxWx7pRO2w` Veiltail Zebra) | High-contrast dark slate water showing neon yellow & violet veiltail zebras. |
| **Crayfish** | `crayfish.webp` (`66.5 KB`) | `DgAtEsqR7XL` (`Electric blue Crayfish`) | `crayfish-preview.mp4` (`0.60 MB`, `DgAtEsqR7XL`) | Clean underwater cobalt-blue crayfish showcase on dark tray. |
| **Freshwater Shrimp** | `freshwater-shrimp.webp` (`82.3 KB`) | `De66yU9xdvf` (`Bloody Mary Shrimps`) | `freshwater-shrimp-preview.mp4` (`0.64 MB`, `De66yU9xdvf`) | Saturated ruby-red colony clearly visible in shallow water. |
| **Feeding & Tank Care** | `aquarium-care.webp` (`32.2 KB`) | `DffOKLYRvul` (Care capsule Reel) | `aquarium-care-preview.mp4` (`0.32 MB`, `DffOKLYRvul` Polar White & fry) | Authentic farm care & fry moment beside breeding pipe. |

## 3. Inside the Farm & From Farm to Home (`public/videos/farm/` & `public/images/farm/`)
| Slot | Source Reel | Format & Size | Reasoning |
|---|---|---|---|
| **Farm Hatchery** | `C3kjpUGJwqu` (`New FARM`) | `farm-hatchery.mp4` (`0.38 MB`) + `farm-hatchery.webp` (`70.0 KB`) | Shows real indoor rows of blue/black breeding tubs & glowing Midhula Farm Hut wall sign. |
| **Breeding & Spawning** | `DgcpK0eRL_i` (`Blue Acara spawning`) | `farm-breeding.mp4` (`0.48 MB`) + `farm-breeding.webp` (`67.9 KB`) | Sharp underwater frame of cichlids guarding eggs on riverbed leaf. |
| **Stage 01 — Discover** | `Df7MoKYx6XR` (`Dark knight red dragon`) | `journey-discover.webp` (`62.0 KB`) | Overhead specimen tray showing vivid fin colouration. |
| **Stage 02 — Enquire** | `DgC8qIXRjbq` (Glass tank platies) | `journey-enquire.webp` (`63.2 KB`) | Clean aquarium glass perspective of healthy colony. |
| **Stage 03 — Packing & Dispatch** | `DfCjsp7xSnw` (Sorting cup & pond) | `journey-dispatch.webp` (`80.1 KB`) | Authentic farm sorting cup preparation aligned with verified Tuesday/Thursday live courier updates. |

## 4. Curated Vertical Reels Showcase (`public/videos/reels/` & `public/images/reels/`)
8 vertical `9:16` Reels (`480px` wide, `CRF 28`, muted, `.webp` poster by default, `preload="none"`, single-active playback on hover/tap):
- `reel-hb-red.mp4` (`0.15 MB`) / `.webp` (`27.2 KB`) — `Dewd87uRrWd`
- `reel-red-santa.mp4` (`0.25 MB`) / `.webp` (`36.4 KB`) — `DgNeOFfxxwl`
- `reel-dark-dragon.mp4` (`0.71 MB`) / `.webp` (`45.5 KB`) — `Df7MoKYx6XR`
- `reel-calico-platy.mp4` (`0.60 MB`) / `.webp` (`36.5 KB`) — `DgVKlN5Rq6l`
- `reel-blue-crayfish.mp4` (`0.80 MB`) / `.webp` (`51.2 KB`) — `DgAtEsqR7XL`
- `reel-bloody-shrimp.mp4` (`0.84 MB`) / `.webp` (`64.0 KB`) — `De66yU9xdvf`
- `reel-veiltail-zebra.mp4` (`0.65 MB`) / `.webp` (`54.2 KB`) — `DgxWx7pRO2w`
- `reel-blue-acara.mp4` (`0.35 MB`) / `.webp` (`56.1 KB`) — `DgkjRFkRvFq`

## 5. Payload Summary
- **Total Still Images (`21` `.webp` assets):** `~1.20 MB` total
- **Total Compressed Video Clips (`18` `.mp4` loops, lazy-loaded on desktop / viewport-auto on mobile):** `10.53 MB` total (`2.73 MB` in `hero/`, `0.86 MB` in `farm/`, `2.59 MB` in `previews/`, `4.35 MB` in `reels/`)
- **Exclusion:** Raw `midhula_farm_hut_posts/` archive excluded from Vercel deployment via `.vercelignore`.
