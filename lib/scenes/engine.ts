import type { CrtPipelineParams } from "@/lib/webgl/crt/crt-pipeline"
import { resolveMacros } from "./macros"
import { getPresetById, SCENE_PRESETS } from "./presets"
import type { MacroName, MacroValues, ScenePreset } from "./types"

export type SceneState = {
  activePreset: ScenePreset
  macros: MacroValues
}

/** Create initial scene state from a preset (defaults to first preset) */
export function createSceneState(presetId?: string): SceneState {
  const fallback = SCENE_PRESETS[0] as ScenePreset
  const preset = (presetId ? getPresetById(presetId) : undefined) ?? fallback
  return {
    activePreset: preset,
    macros: { ...preset.macroDefaults },
  }
}

/** Switch to a new scene preset, resetting macros to its defaults */
export function switchScene(presetId: string): SceneState | null {
  const preset = getPresetById(presetId)
  if (!preset) return null
  return {
    activePreset: preset,
    macros: { ...preset.macroDefaults },
  }
}

/** Update a single macro value, keeping everything else */
export function setMacro(
  state: SceneState,
  name: MacroName,
  value: number
): SceneState {
  return {
    ...state,
    macros: {
      ...state.macros,
      [name]: Math.max(0, Math.min(1, value)),
    },
  }
}

/** Resolve the current scene state into final CRT pipeline params */
export function resolveSceneParams(state: SceneState): CrtPipelineParams {
  return resolveMacros(state.activePreset.baseParams, state.macros)
}
