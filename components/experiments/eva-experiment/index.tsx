"use client"

import { useSceneController } from "@/lib/hooks/use-scene-controller"
import { HtmlInCanvasSurface } from "./html-in-canvas-surface"
import styles from "./index.module.css"
import {
  CombatFeedPanel,
  PrimaryDisplayPanel,
  StatusFooter,
  TelemetryPanel,
  TopBar,
} from "./panels"
import { SceneControls } from "./scene-controls"
import { useEvaDashboard } from "./use-eva-dashboard"

export default function EvaExperiment() {
  const {
    now,
    telemetry,
    gauges,
    blocks,
    logs,
    statusMessage,
    typedLength,
    glitchTarget,
    designation,
  } = useEvaDashboard()

  const scene = useSceneController("eva-terminal")

  return (
    <div className={styles.screen}>
      <HtmlInCanvasSurface crtParams={scene.params}>
        <div className={styles.ui}>
          <TopBar now={now} />

          <main className={styles.mainGrid}>
            <TelemetryPanel telemetry={telemetry} glitchTarget={glitchTarget} />
            <PrimaryDisplayPanel
              designation={designation}
              statusMessage={statusMessage}
              typedLength={typedLength}
            />
            <CombatFeedPanel
              logs={logs}
              gauges={gauges}
              glitchTarget={glitchTarget}
            />
          </main>

          <StatusFooter blocks={blocks} glitchTarget={glitchTarget} />
        </div>
      </HtmlInCanvasSurface>
      <SceneControls controller={scene} />
    </div>
  )
}
