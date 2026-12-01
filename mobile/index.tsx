import "@expo/metro-runtime"
import { registerRootComponent } from "expo"
import * as SQLite from "expo-sqlite"
import React, { useEffect, useState } from "react"
import { ActivityIndicator, Button, Platform, Text, View } from "react-native"

import { initializeAMapSdk } from "@/services/amap"

initializeAMapSdk()

const DATABASE_OPEN_TIMEOUT_MS = 8000

function Root() {
  const [appReady, setAppReady] = useState(Platform.OS !== "web")
  const [startupError, setStartupError] = useState<string | null>(null)
  const [temporaryStorage, setTemporaryStorage] = useState(false)

  useEffect(() => {
    if (Platform.OS !== "web") return
    const onStorageFallback = () => setTemporaryStorage(true)
    window.addEventListener("here-sqlite-storage-fallback", onStorageFallback)

    // Load the Web SQLite worker before screens make synchronous database calls.
    let cancelled = false
    const timeout = setTimeout(() => {
      if (!cancelled) {
        setStartupError("本地数据初始化超时，请刷新页面重试。")
      }
    }, DATABASE_OPEN_TIMEOUT_MS)

    SQLite.openDatabaseAsync("assignment.db")
      .then(() => {
        if (cancelled) return
        clearTimeout(timeout)
        setAppReady(true)
      })
      .catch((error: unknown) => {
        if (cancelled) return
        clearTimeout(timeout)
        console.error("[Database] 初始化失败", error)
        setStartupError(error instanceof Error ? error.message : String(error))
      })

    return () => {
      cancelled = true
      clearTimeout(timeout)
      window.removeEventListener("here-sqlite-storage-fallback", onStorageFallback)
    }
  }, [])

  if (startupError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 28, backgroundColor: "#f6f4e9" }}>
        <Text style={{ color: "#293f32", fontSize: 20, fontWeight: "700", lineHeight: 30 }}>
          学生端暂时无法完成本地初始化
        </Text>
        <Text style={{ marginTop: 10, color: "#536a5d", fontSize: 14, lineHeight: 24 }}>
          {startupError}
        </Text>
        <View style={{ alignSelf: "flex-start", marginTop: 20 }}>
          <Button
            title="重新加载"
            color="#365d47"
            onPress={() => {
              if (typeof window !== "undefined") window.location.reload()
            }}
          />
        </View>
      </View>
    )
  }
  if (!appReady) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#f6f4e9" }}>
        <ActivityIndicator color="#365d47" size="large" />
        <Text style={{ marginTop: 16, color: "#536a5d", fontSize: 14 }}>正在加载学生端</Text>
      </View>
    )
  }

  const { App } = require("@/app") as typeof import("@/app")
  if (temporaryStorage) {
    return (
      <View style={{ flex: 1 }}>
        <Text
          accessibilityRole="alert"
          style={{ backgroundColor: "#FFF4DC", color: "#694509", padding: 10, textAlign: "center" }}
        >
          当前浏览器无法使用持久存储，本机记录仅在此标签页有效。
        </Text>
        <App />
      </View>
    )
  }
  return <App />
}

registerRootComponent(Root)
