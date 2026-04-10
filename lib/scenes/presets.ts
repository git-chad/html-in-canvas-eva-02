import type { ScenePreset } from "./types"

/**
 * 8 authored scene presets. Each represents a distinct display character -
 * a different "mood" of CRT display that tells a story through its
 * parameter space.
 *
 * Base params define the CRT mode and non-macro-driven settings.
 * Macro defaults set the initial positions of the 6 macro controls,
 * which the user can then adjust.
 */
export const SCENE_PRESETS: ScenePreset[] = [
  {
    id: "quiet-broadcast",
    name: "Quiet Broadcast",
    description: "Late-night test pattern. Stable signal, low phosphor hum.",
    baseParams: {
      crtMode: "composite-tv",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.25,
      signal: 0.08,
      glow: 0.35,
      material: 0.2,
      memory: 0.1,
      drift: 0.05,
    },
  },
  {
    id: "museum-crt",
    name: "Museum CRT",
    description: "Pristine shadow mask. Gallery-grade calibration.",
    baseParams: {
      crtMode: "slot-mask",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.1,
      signal: 0.02,
      glow: 0.45,
      material: 0.55,
      memory: 0.05,
      drift: 0.0,
    },
  },
  {
    id: "eva-terminal",
    name: "EVA Terminal",
    description: "NERV-issue operator console. High contrast, phosphor burn.",
    baseParams: {
      crtMode: "aperture-grille",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.35,
      signal: 0.15,
      glow: 0.6,
      material: 0.4,
      memory: 0.25,
      drift: 0.12,
    },
  },
  {
    id: "lab-instrument",
    name: "Lab Instrument",
    description: "Oscilloscope precision. Sharp beam, minimal bloom.",
    baseParams: {
      crtMode: "aperture-grille",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.05,
      signal: 0.0,
      glow: 0.15,
      material: 0.7,
      memory: 0.0,
      drift: 0.0,
    },
  },
  {
    id: "departure-board",
    name: "Departure Board",
    description: "Airport flip display. Worn phosphors, persistent afterimage.",
    baseParams: {
      crtMode: "slot-mask",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.55,
      signal: 0.12,
      glow: 0.25,
      material: 0.35,
      memory: 0.65,
      drift: 0.08,
    },
  },
  {
    id: "archive-transfer",
    name: "Archive Transfer",
    description: "Tape dubbing artifacts. Ghosting and chromatic drift.",
    baseParams: {
      crtMode: "composite-tv",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.45,
      signal: 0.55,
      glow: 0.3,
      material: 0.25,
      memory: 0.7,
      drift: 0.35,
    },
  },
  {
    id: "pirate-signal",
    name: "Pirate Signal",
    description: "Hijacked frequency. Heavy interference, unstable lock.",
    baseParams: {
      crtMode: "composite-tv",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.6,
      signal: 0.8,
      glow: 0.5,
      material: 0.3,
      memory: 0.4,
      drift: 0.7,
    },
  },
  {
    id: "dream-glass",
    name: "Dream Glass",
    description: "Soft phosphor haze. Everything bleeds into memory.",
    baseParams: {
      crtMode: "aperture-grille",
      bloomEnabled: true,
    },
    macroDefaults: {
      age: 0.15,
      signal: 0.05,
      glow: 0.85,
      material: 0.15,
      memory: 0.8,
      drift: 0.2,
    },
  },
]

export function getPresetById(id: string): ScenePreset | undefined {
  return SCENE_PRESETS.find((p) => p.id === id)
}
