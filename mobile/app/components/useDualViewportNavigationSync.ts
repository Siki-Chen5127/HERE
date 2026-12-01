import { useCallback, useEffect, useRef } from "react"
import type { NavigationState, PartialState } from "@react-navigation/native"

import { navigationRef } from "@/navigators/navigationUtilities"

import {
  getDualViewportMode,
  publishNavigationState,
  subscribePreviewMessages,
} from "./dualViewportSync"

type NavigationStateChange = (state: Readonly<NavigationState> | undefined) => void
type SharedNavigationState = NavigationState | PartialState<NavigationState>

function sameState(first: unknown, second: unknown) {
  try {
    return JSON.stringify(first) === JSON.stringify(second)
  } catch {
    return false
  }
}

function getNavigationSignature(
  state: SharedNavigationState | Readonly<NavigationState> | null | undefined,
): string {
  if (!state) return ""
  const route = state.routes[state.index ?? 0]
  if (!route) return ""
  const params = route.params ? JSON.stringify(route.params) : ""
  const childState = route.state as SharedNavigationState | undefined
  return `${route.name}:${params}/${getNavigationSignature(childState)}`
}

export function useDualViewportNavigationSync(onStateChange?: NavigationStateChange) {
  const remoteSignature = useRef("")
  const remoteSignatureUntil = useRef(0)
  const pendingState = useRef<SharedNavigationState | null>(null)
  const mode = getDualViewportMode()

  const applyRemoteState = useCallback((state: SharedNavigationState) => {
    if (!navigationRef.isReady()) {
      pendingState.current = state
      return
    }
    if (sameState(navigationRef.getRootState(), state)) return

    remoteSignature.current = getNavigationSignature(state)
    remoteSignatureUntil.current = Date.now() + 600
    navigationRef.reset(state as SharedNavigationState)
  }, [])

  useEffect(() => {
    if (!mode) return
    return subscribePreviewMessages((message) => {
      if (message.type === "navigation") {
        applyRemoteState(message.state as SharedNavigationState)
      }
    })
  }, [applyRemoteState, mode])

  const handleStateChange = useCallback<NavigationStateChange>(
    (state) => {
      onStateChange?.(state)
      if (!mode || !state) return
      const signature = getNavigationSignature(state)
      if (Date.now() < remoteSignatureUntil.current && signature === remoteSignature.current) {
        remoteSignatureUntil.current = 0
        return
      }
      remoteSignatureUntil.current = 0
      publishNavigationState(state)
    },
    [mode, onStateChange],
  )

  const handleReady = useCallback(() => {
    if (!mode || !navigationRef.isReady()) return
    if (pendingState.current) {
      applyRemoteState(pendingState.current)
      pendingState.current = null
      return
    }
    publishNavigationState(navigationRef.getRootState())
  }, [applyRemoteState, mode])

  return { handleReady, handleStateChange }
}
