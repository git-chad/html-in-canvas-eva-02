"use client"

import { useCallback, useMemo, useState } from "react"
import {
  createSceneState,
  type MacroName,
  resolveSceneParams,
  type SceneState,
  setMacro,
  switchScene,
} from "@/lib/scenes"
import type { CrtPipelineParams } from "@/lib/webgl/crt/crt-pipeline"

export type SceneController = {
  state: SceneState
  params: CrtPipelineParams
  selectScene: (presetId: string) => void
  setMacroValue: (name: MacroName, value: number) => void
}

export function useSceneController(initialPresetId?: string): SceneController {
  const [state, setState] = useState<SceneState>(() =>
    createSceneState(initialPresetId)
  )

  const selectScene = useCallback((presetId: string) => {
    const next = switchScene(presetId)
    if (next) setState(next)
  }, [])

  const setMacroValue = useCallback((name: MacroName, value: number) => {
    setState((prev) => setMacro(prev, name, value))
  }, [])

  const params = useMemo(() => resolveSceneParams(state), [state])

  return { state, params, selectScene, setMacroValue }
}
