"use client"

import { useCallback, useState } from "react"
import type { SceneController } from "@/lib/hooks/use-scene-controller"
import { MACRO_DEFINITIONS } from "@/lib/scenes/macros"
import { SCENE_PRESETS } from "@/lib/scenes/presets"
import type { MacroName } from "@/lib/scenes/types"
import styles from "./scene-controls.module.css"

export function SceneControls({ controller }: { controller: SceneController }) {
  const { state, selectScene, setMacroValue } = controller
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={styles.controlBar}>
      <SceneSelector
        activeId={state.activePreset.id}
        expanded={expanded}
        onToggle={() => setExpanded((v) => !v)}
        onSelect={(id) => {
          selectScene(id)
          setExpanded(false)
        }}
      />
      <div className={styles.macroRow}>
        {MACRO_DEFINITIONS.map((def) => (
          <MacroSlider
            key={def.name}
            name={def.name}
            label={def.label}
            value={state.macros[def.name]}
            onChange={setMacroValue}
          />
        ))}
      </div>
    </div>
  )
}

function SceneSelector({
  activeId,
  expanded,
  onToggle,
  onSelect,
}: {
  activeId: string
  expanded: boolean
  onToggle: () => void
  onSelect: (id: string) => void
}) {
  const active = SCENE_PRESETS.find((p) => p.id === activeId)

  return (
    <div className={styles.sceneSelector}>
      <button type="button" className={styles.sceneTrigger} onClick={onToggle}>
        <span className={styles.sceneLabel}>SCENE</span>
        <span className={styles.sceneName}>{active?.name ?? "---"}</span>
        <span className={styles.sceneChevron}>
          {expanded ? "\u2303" : "\u2304"}
        </span>
      </button>
      {expanded && (
        <div className={styles.sceneDropdown}>
          {SCENE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`${styles.sceneOption} ${
                preset.id === activeId ? styles.sceneOptionActive : ""
              }`}
              onClick={() => onSelect(preset.id)}
            >
              <span className={styles.sceneOptionName}>{preset.name}</span>
              <span className={styles.sceneOptionDesc}>
                {preset.description}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function MacroSlider({
  name,
  label,
  value,
  onChange,
}: {
  name: MacroName
  label: string
  value: number
  onChange: (name: MacroName, value: number) => void
}) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(name, Number.parseFloat(e.target.value))
    },
    [name, onChange]
  )

  return (
    <div className={styles.macroSlider}>
      <label className={styles.macroLabel} htmlFor={`macro-${name}`}>
        {label}
      </label>
      <input
        id={`macro-${name}`}
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={value}
        onChange={handleChange}
        className={styles.macroInput}
      />
      <span className={styles.macroValue}>{(value * 100).toFixed(0)}</span>
    </div>
  )
}
