// @ts-nocheck

import { float, texture as tslTexture, uv, vec2 } from "three/tsl"
import * as THREE from "three/webgpu"

/**
 * Creates a placeholder texture whose format/type matches the pipeline render
 * targets (HalfFloatType, RGBAFormat, nearest filtering, no mipmaps).
 * Using a matching placeholder avoids a potential Three.js TSL pipeline
 * recompilation when the real render-target texture is first assigned.
 */
export function createPipelinePlaceholder() {
  const tex = new THREE.Texture()
  tex.type = THREE.HalfFloatType
  tex.format = THREE.RGBAFormat
  tex.minFilter = THREE.NearestFilter
  tex.magFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  return tex
}

/**
 * Simplified PassNode for standalone fullscreen post-processing.
 * Stripped of blend/mask/composite/hue/saturation layers from the original
 * shader-lab PassNode — this pipeline only uses CrtPass as a direct filter.
 */
export class PassNode {
  layerId
  enabled = true
  scene
  camera
  material
  inputNode
  effectNode

  constructor(layerId) {
    this.layerId = layerId
    this.scene = new THREE.Scene()
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.material = new THREE.MeshBasicNodeMaterial()
    const renderTargetUv = vec2(uv().x, float(1).sub(uv().y))
    this.inputNode = tslTexture(createPipelinePlaceholder(), renderTargetUv)
    this.effectNode = this.buildEffectNode()
    this.material.colorNode = this.effectNode
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material)
    mesh.frustumCulled = false
    this.scene.add(mesh)
  }

  render(renderer, inputTexture, outputTarget, time, delta) {
    this.inputNode.value = inputTexture
    this.beforeRender(time, delta)
    renderer.setRenderTarget(outputTarget)
    renderer.render(this.scene, this.camera)
  }

  updateParams(_params) {}

  resize(_width, _height) {}

  updateLogicalSize(_width, _height) {}

  needsContinuousRender() {
    return false
  }

  dispose() {
    this.scene.clear()
    this.material.dispose()
  }

  getCompileTarget() {
    return { scene: this.scene, camera: this.camera }
  }

  beforeRender(_time, _delta) {}

  buildEffectNode() {
    return this.inputNode
  }

  rebuildEffectNode() {
    this.effectNode = this.buildEffectNode()
    this.material.colorNode = this.effectNode
    this.material.needsUpdate = true
  }
}
