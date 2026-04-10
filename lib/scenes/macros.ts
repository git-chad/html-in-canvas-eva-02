import type { CrtPipelineParams } from "@/lib/webgl/crt/crt-pipeline"
import type { MacroDefinition, MacroValues } from "./types"

/**
 * The 6 macro controls and the CRT parameters they influence.
 *
 * Each macro drives several params in coordinated ways to produce
 * a single perceptual dimension the user can steer.
 */
export const MACRO_DEFINITIONS: MacroDefinition[] = [
  {
    name: "age",
    label: "Age",
    mappings: [
      { param: "scanlineIntensity", min: 0, max: 0.85 },
      { param: "flickerIntensity", min: 0, max: 0.14, curve: 1.5 },
      { param: "maskIntensity", min: 0.72, max: 1.12 },
      { param: "barrelDistortion", min: 0, max: 0.22, curve: 1.3 },
      { param: "vignetteIntensity", min: 0.05, max: 0.7 },
      { param: "shoulder", min: 0.1, max: 0.5 },
    ],
  },
  {
    name: "signal",
    label: "Signal",
    mappings: [
      { param: "chromaticAberration", min: 0, max: 1.8 },
      { param: "signalArtifacts", min: 0, max: 0.85 },
      { param: "glitchIntensity", min: 0, max: 0.65, curve: 1.8 },
      { param: "glitchSpeed", min: 0.4, max: 4.5 },
      { param: "flickerIntensity", min: 0, max: 0.08 },
    ],
  },
  {
    name: "glow",
    label: "Glow",
    mappings: [
      { param: "bloomIntensity", min: 0.3, max: 3.5 },
      { param: "bloomRadius", min: 0.4, max: 2.8 },
      { param: "bloomSoftness", min: 0, max: 0.65 },
      { param: "bloomThreshold", min: 0.35, max: 0.02, curve: 0.7 },
      { param: "brightness", min: 0.9, max: 1.5 },
    ],
  },
  {
    name: "material",
    label: "Material",
    mappings: [
      { param: "cellSize", min: 3, max: 10 },
      { param: "beamFocus", min: 0, max: 0.8 },
      { param: "highlightDrive", min: 1.0, max: 1.8 },
      { param: "highlightThreshold", min: 0.72, max: 0.35 },
      { param: "chromaRetention", min: 1.4, max: 0.6 },
    ],
  },
  {
    name: "memory",
    label: "Memory",
    mappings: [
      { param: "persistence", min: 0, max: 0.85, curve: 1.4 },
      { param: "shadowLift", min: 0.5, max: 0.95 },
      { param: "bloomSoftness", min: 0, max: 0.4 },
      { param: "brightness", min: 1.0, max: 1.3 },
    ],
  },
  {
    name: "drift",
    label: "Drift",
    mappings: [
      { param: "flickerIntensity", min: 0, max: 0.12 },
      { param: "glitchIntensity", min: 0, max: 0.3, curve: 2 },
      { param: "glitchSpeed", min: 0.2, max: 2.0 },
      { param: "barrelDistortion", min: 0, max: 0.08 },
      { param: "chromaticAberration", min: 0, max: 0.5 },
    ],
  },
]

/** Apply a curve-shaped lerp */
function shapedLerp(t: number, min: number, max: number, curve = 1): number {
  const shaped = curve === 1 ? t : t ** curve
  return min + (max - min) * shaped
}

/**
 * Given a scene's base params and current macro values,
 * compute the final CRT params by blending macro contributions
 * additively on top of the base.
 *
 * For params touched by multiple macros, we average the macro-driven
 * offsets from the base value.
 */
export function resolveMacros(
  baseParams: CrtPipelineParams,
  macros: MacroValues
): CrtPipelineParams {
  // Collect all macro contributions per param
  const contributions = new Map<
    keyof CrtPipelineParams,
    { sum: number; count: number }
  >()

  for (const def of MACRO_DEFINITIONS) {
    const macroValue = macros[def.name]
    for (const mapping of def.mappings) {
      const resolved = shapedLerp(
        macroValue,
        mapping.min,
        mapping.max,
        mapping.curve
      )
      const existing = contributions.get(mapping.param)
      if (existing) {
        existing.sum += resolved
        existing.count += 1
      } else {
        contributions.set(mapping.param, { sum: resolved, count: 1 })
      }
    }
  }

  // Build the final params object starting from base
  const result: CrtPipelineParams = { ...baseParams }

  for (const [param, { sum, count }] of contributions) {
    const averaged = sum / count
    // Type-safe assignment: only set numeric params this way
    if (param === "crtMode" || param === "bloomEnabled") continue
    ;(result as Record<string, number>)[param] = averaged
  }

  return result
}
