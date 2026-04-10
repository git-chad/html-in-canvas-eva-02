"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"
import { useCrtPipeline } from "@/lib/hooks/use-crt-pipeline"
import type { CrtPipelineParams } from "@/lib/webgl/crt/crt-pipeline"
import styles from "./index.module.css"

type Canvas2DWithHtmlInCanvas = CanvasRenderingContext2D & {
  drawElementImage?: (
    element: Element,
    dx: number,
    dy: number,
    dWidth?: number,
    dHeight?: number
  ) => DOMMatrix
}

type HtmlInCanvasElement = HTMLCanvasElement & {
  onpaint: ((event: Event) => void) | null
  requestPaint?: () => void
}

export function HtmlInCanvasSurface({
  children,
  crtParams,
}: {
  children: ReactNode
  crtParams?: CrtPipelineParams
}) {
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const outputCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const [status, setStatus] = useState("")

  const { ready, pipelineRef } = useCrtPipeline(outputCanvasRef)

  // Push scene-derived CRT params to the pipeline whenever they change
  useEffect(() => {
    if (ready && pipelineRef.current && crtParams) {
      pipelineRef.current.updateParams(crtParams)
    }
  }, [ready, pipelineRef, crtParams])

  useEffect(() => {
    const sourceCanvas = sourceCanvasRef.current as HtmlInCanvasElement | null
    const content = contentRef.current
    let frameId = 0

    if (!(sourceCanvas && content)) {
      return
    }

    const context = sourceCanvas.getContext(
      "2d"
    ) as Canvas2DWithHtmlInCanvas | null

    if (!context?.drawElementImage) {
      setStatus("drawElementImage() is missing in this browser build")
      return
    }

    const drawElementImage = context.drawElementImage.bind(context)
    sourceCanvas.setAttribute("layoutsubtree", "")

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (!entry) {
        return
      }

      const box = entry.devicePixelContentBoxSize?.[0]
      const dpr = window.devicePixelRatio
      const width = box?.inlineSize ?? Math.round(entry.contentRect.width * dpr)
      const height =
        box?.blockSize ?? Math.round(entry.contentRect.height * dpr)

      if (width !== sourceCanvas.width || height !== sourceCanvas.height) {
        sourceCanvas.width = width
        sourceCanvas.height = height
      }

      pipelineRef.current?.resize(
        entry.contentRect.width,
        entry.contentRect.height,
        dpr
      )
      sourceCanvas.requestPaint?.()
    })

    sourceCanvas.onpaint = () => {
      const width = sourceCanvas.width
      const height = sourceCanvas.height

      if (!(width && height)) {
        return
      }

      context.reset()
      context.clearRect(0, 0, width, height)
      drawElementImage(content, 0, 0)

      if (ready && pipelineRef.current) {
        pipelineRef.current.render(sourceCanvas)
      }
    }

    resizeObserver.observe(sourceCanvas, { box: "device-pixel-content-box" })

    const requestNextPaint = () => {
      sourceCanvas.requestPaint?.()
      frameId = window.requestAnimationFrame(requestNextPaint)
    }

    requestNextPaint()

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      sourceCanvas.onpaint = null
    }
  }, [ready, pipelineRef])

  return (
    <div className={styles.surfaceContainer}>
      <canvas ref={sourceCanvasRef} className={styles.sourceCanvas}>
        <div ref={contentRef} className={styles.surfaceContent}>
          {children}
        </div>
      </canvas>
      <canvas ref={outputCanvasRef} className={styles.outputCanvas} />
      <div className={styles.canvasStatus}>{status}</div>
    </div>
  )
}
