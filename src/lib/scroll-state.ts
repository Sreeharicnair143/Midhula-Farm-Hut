export interface AquaticScrollState {
  /** Overall dive progress across Hero + Section 2 (0 = water surface, 1 = deep habitat) */
  diveProgress: number;
  /** Overall page progress (0..1) */
  pageProgress: number;
  /** Normalized pointer X (-1..1) */
  pointerX: number;
  /** Normalized pointer Y (-1..1) */
  pointerY: number;
  /** Active dive chapter index (0, 1, 2) */
  activeChapter: number;
  /** Whether the 3D aquatic canvas is currently visible in the upper immersive stage */
  canvasVisible: boolean;
}

export const aquaticScrollState: AquaticScrollState = {
  diveProgress: 0,
  pageProgress: 0,
  pointerX: 0,
  pointerY: 0,
  activeChapter: 0,
  canvasVisible: true,
};
