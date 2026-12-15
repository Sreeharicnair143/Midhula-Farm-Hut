"use client";

import dynamic from "next/dynamic";

const AquaticCanvas = dynamic(
  () => import("./AquaticCanvas").then((mod) => mod.AquaticCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(72,205,210,0.16)_0%,rgba(20,27,32,0.55)_52%,#090D10_100%)]"
      />
    ),
  }
);

export function AquaticBackdrop() {
  return <AquaticCanvas />;
}
