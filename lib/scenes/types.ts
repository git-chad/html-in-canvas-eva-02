import type { CrtPipelineParams } from "@/lib/webgl/crt/crt-pipeline"

/** Names of the 6 macro controls */
export type MacroName =
  | "age"
  | "signal"
  | "glow"
  | "material"
  | "memory"
  | "drift"

/** Macro values are normalized 0-1 */
export type MacroValues = Record<MacroName, number>

/** A scene preset: base CRT params + default macro positions */
export type ScenePreset = {
  id: string
  name: string
  description: string
  baseParams: CrtPipelineParams
  macroDefaults: MacroValues
}

/** A single macro's mapping: which CRT params it drives and how */
export type MacroMapping = {
  param: keyof CrtPipelineParams
  /** Value at macro = 0 */
  min: number
  /** Value at macro = 1 */
  max: number
  /**
   * Optional curve exponent. Default 1 (linear).
   * >1 = slow start, <1 = fast start
   */
  curve?: number
}

/** Full definition of a macro control */
export type MacroDefinition = {
  name: MacroName
  label: string
  mappings: MacroMapping[]
}

export const MACRO_NAMES: MacroName[] = [
  "age",
  "signal",
  "glow",
  "material",
  "memory",
  "drift",
]
