import { useEffect, useRef } from "react"

import {
  getDualViewportMode,
  subscribePreviewMessages,
  type PreviewContentKind,
} from "./dualViewportSync"

const DATA_EVENT = "here:dual-viewport-data"

export function useDualViewportDataReceiver() {
  const mode = getDualViewportMode()

  useEffect(() => {
    if (!mode) return
    return subscribePreviewMessages((message) => {
      if (message.type !== "data") return
      window.dispatchEvent(new CustomEvent(DATA_EVENT, { detail: { kind: message.kind } }))
    })
  }, [mode])
}

export function useDualViewportRefresh(refresh: () => void, kind?: PreviewContentKind) {
  const refreshRef = useRef(refresh)

  useEffect(() => {
    refreshRef.current = refresh
  }, [refresh])

  useEffect(() => {
    const onRefresh = (event: Event) => {
      const dataKind = (event as CustomEvent<{ kind: PreviewContentKind }>).detail?.kind
      if (kind && dataKind !== kind) return
      window.setTimeout(() => refreshRef.current(), 160)
    }
    window.addEventListener(DATA_EVENT, onRefresh)
    return () => window.removeEventListener(DATA_EVENT, onRefresh)
  }, [kind])
}
