import { Platform } from "react-native"

export type DualViewportMode = "phone" | "wide"
export type PreviewContentKind = "content" | "chat" | "contacts" | "mood" | "profile" | "support"

type PreviewMessage =
  | { type: "navigation"; sourceId: string; messageId: string; state: unknown }
  | { type: "data"; sourceId: string; messageId: string; kind: PreviewContentKind }
  | { type: "session-ended"; sourceId: string; messageId: string }

type PreviewPayload =
  | { type: "navigation"; state: unknown }
  | { type: "data"; kind: PreviewContentKind }
  | { type: "session-ended" }

const CHANNEL_NAME = "here-student-dual-viewport-v1"
const STORAGE_EVENT_KEY = "__here_dual_viewport_event__"
const SOURCE_ID = `${Date.now()}-${Math.random().toString(36).slice(2)}`

let channel: BroadcastChannel | null | undefined
let sequence = 0

function canUseWeb() {
  return Platform.OS === "web" && typeof window !== "undefined"
}

export function getDualViewportMode(): DualViewportMode | null {
  if (!canUseWeb()) return null
  const value = new URLSearchParams(window.location.search).get("dualViewport")
  return value === "phone" || value === "wide" ? value : null
}

export function isDualViewportFrame() {
  return getDualViewportMode() !== null
}

export function getDualViewportUrl(mode: DualViewportMode) {
  const url = new URL(window.location.href)
  url.searchParams.set("dualViewport", mode)
  url.hash = ""
  return `${url.pathname}${url.search}`
}

function getChannel() {
  if (!canUseWeb()) return null
  if (channel !== undefined) return channel
  if (typeof BroadcastChannel === "undefined") {
    channel = null
    return channel
  }
  channel = new BroadcastChannel(CHANNEL_NAME)
  return channel
}

function publishMessage(message: PreviewPayload) {
  if (!isDualViewportFrame()) return
  const payload = {
    ...message,
    sourceId: SOURCE_ID,
    messageId: `${SOURCE_ID}-${++sequence}`,
  } as PreviewMessage

  getChannel()?.postMessage(payload)
  try {
    window.localStorage.setItem(STORAGE_EVENT_KEY, JSON.stringify(payload))
    window.localStorage.removeItem(STORAGE_EVENT_KEY)
  } catch {
    // BroadcastChannel is the primary path. Storage is only a compatibility fallback.
  }
}

export function publishNavigationState(state: unknown) {
  publishMessage({ type: "navigation", state })
}

export function publishPreviewDataChanged(kind: PreviewContentKind = "content") {
  publishMessage({ type: "data", kind })
}

export function publishPreviewSessionEnded() {
  publishMessage({ type: "session-ended" })
}

export function subscribePreviewMessages(listener: (message: PreviewMessage) => void) {
  if (!canUseWeb()) return () => {}

  const seen = new Set<string>()
  const receive = (message: PreviewMessage) => {
    if (message.sourceId === SOURCE_ID || seen.has(message.messageId)) return
    seen.add(message.messageId)
    if (seen.size > 80) seen.delete(seen.values().next().value as string)
    listener(message)
  }
  const onChannelMessage = (event: MessageEvent<PreviewMessage>) => receive(event.data)
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_EVENT_KEY || !event.newValue) return
    try {
      receive(JSON.parse(event.newValue) as PreviewMessage)
    } catch {
      // Ignore malformed compatibility messages.
    }
  }

  getChannel()?.addEventListener("message", onChannelMessage)
  window.addEventListener("storage", onStorage)
  return () => {
    getChannel()?.removeEventListener("message", onChannelMessage)
    window.removeEventListener("storage", onStorage)
  }
}
