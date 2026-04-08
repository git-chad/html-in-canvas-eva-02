// @ts-nocheck
import * as THREE from "three/webgpu"
import { CrtPass } from "./crt-pass"

export type CrtPipelineParams = {
  crtMode?: "slot-mask" | "aperture-grille" | "composite-tv"
  cellSize?: number
  scanlineIntensity?: number
  maskIntensity?: number
  barrelDistortion?: number
  chromaticAberration?: number
  beamFocus?: number
  brightness?: number
  highlightDrive?: number
  highlightThreshold?: number
  shoulder?: number
  chromaRetention?: number
  shadowLift?: number
  persistence?: number
  vignetteIntensity?: number
  flickerIntensity?: number
  glitchIntensity?: number
  glitchSpeed?: number
  signalArtifacts?: number
  bloomEnabled?: boolean
  bloomIntensity?: number
  bloomRadius?: number
  bloomSoftness?: number
  bloomThreshold?: number
}

export class CrtPipeline {
  private renderer: THREE.WebGPURenderer
  private crtPass: CrtPass
  private canvasTexture: THREE.CanvasTexture | null = null
  private initialized = false
  private lastTime = 0

  constructor(outputCanvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGPURenderer({
      canvas: outputCanvas,
      alpha: false,
      antialias: false,
    })
    this.crtPass = new CrtPass("eva-crt")
  }

  async initialize(): Promise<void> {
    await this.renderer.init()
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.NoToneMapping
    this.renderer.setClearColor("#000000", 1)
    this.lastTime = performance.now() / 1000
    this.initialized = true
  }

  render(sourceCanvas: HTMLCanvasElement): void {
    if (!this.initialized) return

    if (!this.canvasTexture) {
      this.canvasTexture = new THREE.CanvasTexture(sourceCanvas)
      this.canvasTexture.minFilter = THREE.LinearFilter
      this.canvasTexture.magFilter = THREE.LinearFilter
      this.canvasTexture.generateMipmaps = false
      this.canvasTexture.colorSpace = THREE.SRGBColorSpace
      this.canvasTexture.flipY = false
    }

    this.canvasTexture.image = sourceCanvas
    this.canvasTexture.needsUpdate = true

    const now = performance.now() / 1000
    const delta = now - this.lastTime
    this.lastTime = now

    this.crtPass.render(this.renderer, this.canvasTexture, null, now, delta)
  }

  resize(width: number, height: number, pixelRatio: number): void {
    this.renderer.setPixelRatio(pixelRatio)
    this.renderer.setSize(width, height, false)
    const pw = Math.round(width * pixelRatio)
    const ph = Math.round(height * pixelRatio)
    this.crtPass.resize(pw, ph)
  }

  updateParams(params: CrtPipelineParams): void {
    this.crtPass.updateParams(params)
  }

  dispose(): void {
    this.crtPass.dispose()
    this.canvasTexture?.dispose()
    this.renderer.dispose()
  }
}
