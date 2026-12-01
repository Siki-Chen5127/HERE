import { Platform } from "react-native"

import { load, save } from "@/utils/storage"

const PREFIX = "dualViewport"

export const previewMirrorKeys = {
  contacts: (ownerId: string) => `${PREFIX}.contacts.${ownerId}`,
  moods: (userId: string) => `${PREFIX}.moods.${userId}`,
  profile: (ownerId: string) => `${PREFIX}.profile.${ownerId}`,
}

export function readPreviewMirror<T>(key: string): T | null {
  if (Platform.OS !== "web") return null
  return load<T>(key)
}

export function writePreviewMirror<T>(key: string, value: T) {
  if (Platform.OS !== "web") return false
  return save(key, value)
}
