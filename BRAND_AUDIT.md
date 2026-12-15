# Brand Audit — Midhula Farm Hut

## 1. Verified Brand Identity
- **Brand Name:** Midhula Farm Hut
- **Business Type:** Ornamental Fish Farm
- **Location:** Thrissur, Kerala, India
- **Instagram:** `https://www.instagram.com/midhula_farm_hut/` (`@midhula_farm_hut`)
- **Audience Stats (Editable in `src/config/site.ts`):** `28.8K+` followers, `1,578` posts
- **WhatsApp:** `+91 8129120437` (`https://wa.me/918129120437`)

## 2. Logo & Color Palette Verification
- Inspected real brand sign & circular emblem in `C3kjpUGJwqu` (`New FARM` Reel):
  - Circular dark-wall sign featuring a leaping curved fish emblem inside a glowing circular ring with vibrant magenta/coral, lime green, and cyan accents over deep charcoal.
- **Refined Design Tokens (`src/app/globals.css`):**
  - Primary Canvas (Deep Charcoal): `#090D10`
  - Elevated Surface (Slate Charcoal): `#141B20`
  - Brand Accent 1 (Signature Magenta): `#D52F91`
  - Brand Accent 2 (Signature Lime): `#A9D84E`
  - Aquatic Atmosphere (Freshwater Cyan): `#48CDD2`
  - Primary Ink / Muted Ink: `#F3F5F3` / `#9AA8A5`

## 3. Verified Offerings & Activities from `midhula_farm_hut_posts/`
Extracted strictly from `midhula_farm_hut_posts/metadata.json` (32 posts cataloged) and visual inspection of all 29 `.mp4` Reels in `midhula_farm_hut_posts/Videos/`:
- **Guppies:** HB Red (`Dewd87uRrWd`), Red Head Santa (`DgNeOFfxxwl`), Dark Knight Red Dragon (`Df7MoKYx6XR`), Guppy Fries (`Dgh7OIARwYm`)
- **Platies:** Calico Platy (`DgVKlN5Rq6l`), Koi/Calico Platy colony (`DgC8qIXRjbq`)
- **Ornamental Fish & Cichlids:** Veiltail Zebra (`DgxWx7pRO2w`), Blue Acara Cichlids (`DgkjRFkRvFq`, `DgcpK0eRL_i`, `Dgu56J8Rv8s`), Polar White (`Dfw9h66xKmu`, `DfVEkEER69T`), Rainbow Cichlid (`DfKslgZxvrh`), Green Terror (`DfruFxKRfxm`)
- **Crayfish:** Electric Blue Crayfish (`DgAtEsqR7XL`, `Df4t0kIxQI2`), Red & Orange Crayfish (`DgSkfOxR-iE`, `De4PtlsxY0b`, `DfHwqFwxAHj`)
- **Freshwater Shrimp:** Bloody Mary Shrimps (`De66yU9xdvf`), Juvenile Shrimp (`Dfmrb9NRztf`)
- **Feeding, Breeding & Tank Care:** Feeding Time (`DgfY3-mxufM`), aquarium care capsule (`DffOKLYRvul`), Polar treatment (`DfVEkEER69T`), egg-laying & hatching (`DgcpK0eRL_i`, `Df95UJMRmsg`)
- **Farm Facility & Live Dispatch:** Indoor tub facility (`C3kjpUGJwqu`), sorting & holding cups (`DfCjsp7xSnw`), Tuesday & Thursday live fish courier mentions (`DgsumT7zlP_`, `DgIcPTfRQhg`, `DezUDVIxFMu`)

## 4. 3D Model Audit (`public/models/`)
- Inspected `public/models/fish/` and `public/models/environment/`: **No `.glb` or `.gltf` fish models exist.**
- **Decision:** Keep Three.js strictly atmospheric (water surface refraction plane, volumetric god rays, caustic floor/shimmer, instanced floating particles & rising bubbles, scroll-driven camera descent) and showcase real Midhula Farm Hut processed fish videos and extracted `.webp` stills across layered parallax planes.
