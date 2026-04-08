"use client"

import { type RefObject, useEffect, useRef, useState } from "react"
import {
  CrtPipeline,
  type CrtPipelineParams,
} from "@/lib/webgl/crt/crt-pipeline"

export function useCrtPipeline(
  outputCanvasRef: RefObject<HTMLCanvasElement | null>,
  params?: CrtPipelineParams
) {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const pipelineRef = useRef<CrtPipeline | null>(null)
  const paramsRef = useRef(params)
  paramsRef.current = params

  useEffect(() => {
    const canvas = outputCanvasRef.current
    if (!canvas) return

    if (!("gpu" in navigator)) {
      setError("WebGPU is not available")
      return
    }

    const pipeline = new CrtPipeline(canvas)
    pipelineRef.current = pipeline
    let cancelled = false

    pipeline
      .initialize()
      .then(() => {
        if (!cancelled) {
          if (paramsRef.current) {
            pipeline.updateParams(paramsRef.current)
          }
          setReady(true)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Pipeline init failed")
        }
      })

    return () => {
      cancelled = true
      pipelineRef.current = null
      pipeline.dispose()
      setReady(false)
    }
  }, [outputCanvasRef])

  return { ready, error, pipelineRef }
}
