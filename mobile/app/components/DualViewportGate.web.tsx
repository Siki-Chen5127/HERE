import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { ReactNode } from "react"

import { useAuth } from "@/context/AuthContext"
import { useViewport } from "@/utils/useViewport"

import {
  getDualViewportMode,
  getDualViewportUrl,
  subscribePreviewMessages,
} from "./dualViewportSync"

const DESKTOP_BREAKPOINT = 1240
const WIDE_WIDTH = 1240
const WIDE_HEIGHT = 980

const styles = `
  .here-dual-shell {
    --dual-ink: #293f32;
    --dual-muted: #536a5d;
    --dual-deep: #315c45;
    --dual-paper: #f6f4e9;
    min-height: 100svh;
    overflow-x: hidden;
    background:
      radial-gradient(circle at 12% 4%, rgba(248, 237, 194, .75), transparent 30%),
      radial-gradient(circle at 92% 15%, rgba(218, 232, 207, .9), transparent 37%),
      var(--dual-paper);
    color: var(--dual-ink);
    font-family: "Microsoft YaHei UI", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif;
  }
  .here-dual-shell, .here-dual-shell * { box-sizing: border-box; }
  .here-dual-shell::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: .22;
    background-image: radial-gradient(rgba(61, 92, 71, .22) .7px, transparent .7px);
    background-size: 24px 24px;
    mask-image: linear-gradient(to bottom, black, transparent 84%);
  }
  .here-dual-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1720px;
    margin: 0 auto;
    padding: 22px clamp(20px, 3vw, 44px) 30px;
  }
  .here-dual-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    min-height: 62px;
    padding-bottom: 18px;
    border-bottom: 1px solid rgba(77, 105, 82, .17);
  }
  .here-dual-brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .here-dual-mark {
    width: 43px;
    height: 43px;
    display: grid;
    place-items: center;
    border-radius: 15px 15px 15px 5px;
    background: var(--dual-deep);
    color: #f7edcf;
    flex: none;
  }
  .here-dual-brand strong { display: block; font-size: 19px; letter-spacing: .08em; line-height: 1.1; }
  .here-dual-brand span { display: block; color: var(--dual-muted); font-size: 13px; margin-top: 3px; }
  .here-dual-status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    padding: 0 13px;
    border: 1px solid rgba(65, 103, 76, .2);
    border-radius: 999px;
    color: var(--dual-deep);
    background: rgba(255, 253, 245, .7);
    font-size: 13px;
    font-weight: 650;
    white-space: nowrap;
  }
  .here-dual-status::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #568266;
    box-shadow: 0 0 0 4px rgba(86, 130, 102, .12);
  }
  .here-dual-heading {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 30px;
    padding: 18px 0 14px;
  }
  .here-dual-heading h1 {
    margin: 0;
    font-size: clamp(24px, 2.2vw, 34px);
    line-height: 1.25;
    letter-spacing: -.035em;
  }
  .here-dual-heading p {
    max-width: 620px;
    margin: 0;
    color: var(--dual-muted);
    font-size: 14px;
    line-height: 1.75;
  }
  .here-dual-stage {
    display: grid;
    grid-template-columns: 396px minmax(0, 1fr);
    align-items: center;
    gap: clamp(22px, 2.5vw, 42px);
    min-height: 820px;
  }
  .here-device-column { min-width: 0; }
  .here-device-label {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
    color: var(--dual-ink);
    font-size: 13px;
    font-weight: 650;
  }
  .here-device-label span { color: var(--dual-muted); font-weight: 450; }
  .here-phone-outer {
    width: 396px;
    padding: 10px;
    border-radius: 43px;
    background: linear-gradient(150deg, #48574d, #1d2a23 60%, #465149);
    box-shadow: 0 22px 50px rgba(43, 63, 48, .2), inset 0 0 0 1px rgba(255,255,255,.16);
  }
  .here-phone-screen {
    position: relative;
    overflow: hidden;
    width: 375px;
    height: 812px;
    border-radius: 34px;
    background: #f6f4e9;
  }
  .here-phone-screen iframe { display: block; width: 100%; height: 100%; border: 0; background: #f6f4e9; }
  .here-phone-notch {
    position: absolute;
    z-index: 2;
    top: 9px;
    left: 50%;
    width: 104px;
    height: 25px;
    border-radius: 0 0 15px 15px;
    transform: translateX(-50%);
    background: #1e2b24;
    pointer-events: none;
  }
  .here-wide-frame {
    overflow: hidden;
    border: 12px solid #35443b;
    border-radius: 29px;
    background: #35443b;
    box-shadow: 0 24px 55px rgba(43, 63, 48, .17);
  }
  .here-browser-bar {
    height: 38px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 12px;
    color: #e6ecde;
    font-size: 12px;
  }
  .here-browser-dot { width: 8px; height: 8px; border-radius: 50%; background: #829283; }
  .here-browser-address {
    flex: 1;
    margin-left: 8px;
    padding: 5px 12px;
    border-radius: 8px;
    color: #6d7e70;
    background: #f3f4e9;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .here-wide-viewport { position: relative; overflow: hidden; background: #f6f4e9; }
  .here-wide-viewport iframe {
    position: absolute;
    inset: 0 auto auto 0;
    display: block;
    width: 1240px;
    height: 980px;
    border: 0;
    transform-origin: top left;
    background: #f6f4e9;
  }
  .here-dual-note {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 2px;
    color: var(--dual-muted);
    font-size: 12px;
    line-height: 1.6;
  }
  .here-dual-note svg { flex: none; margin-top: 1px; }
  @media (max-width: 1420px) {
    .here-dual-stage { grid-template-columns: 376px minmax(0, 1fr); min-height: 790px; }
    .here-phone-outer { width: 376px; }
    .here-phone-screen { width: 355px; height: 760px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .here-dual-shell *, .here-dual-shell *::before { scroll-behavior: auto !important; }
  }
`

function LeafMark() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 3.5c.5 5.5-1.8 11.9-7.5 13.2a6 6 0 0 1-7.3-6C6.1 5.2 12.8 3.3 20.5 3.5Z" />
      <path d="M3.5 21c3-6 6.2-8.8 12-12.2" />
    </svg>
  )
}

function WideViewport() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.7)

  useLayoutEffect(() => {
    const element = viewportRef.current
    if (!element) return
    const update = () => {
      const availableWidth = element.clientWidth
      setScale(Math.min(0.8, Math.max(0.56, availableWidth / WIDE_WIDTH)))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const height = Math.round(WIDE_HEIGHT * scale)
  return (
    <div className="here-wide-frame">
      <div className="here-browser-bar" aria-hidden="true">
        <i className="here-browser-dot" />
        <i className="here-browser-dot" />
        <i className="here-browser-dot" />
        <span className="here-browser-address">HERE / 学生端宽屏视图</span>
      </div>
      <div ref={viewportRef} className="here-wide-viewport" style={{ height }}>
        <iframe
          src={getDualViewportUrl("wide")}
          title="HERE 学生端宽屏视图"
          allow="geolocation"
          style={{ transform: `scale(${scale})` }}
        />
      </div>
    </div>
  )
}

function DualViewportHost() {
  useEffect(
    () =>
      subscribePreviewMessages((message) => {
        if (message.type === "session-ended") window.location.reload()
      }),
    [],
  )

  return (
    <main className="here-dual-shell">
      <style>{styles}</style>
      <div className="here-dual-inner">
        <header className="here-dual-topbar">
          <div className="here-dual-brand">
            <span className="here-dual-mark">
              <LeafMark />
            </span>
            <div>
              <strong>HERE</strong>
              <span>学生端双视口体验</span>
            </div>
          </div>
          <div className="here-dual-status">即时同步</div>
        </header>
        <section className="here-dual-heading">
          <h1>同一份关怀，适配每一块屏幕。</h1>
          <p>
            左、右两个视图共用登录状态和页面路径。在任一侧切换页面或完成操作，另一侧会同步更新。
          </p>
        </section>
        <section className="here-dual-stage" aria-label="学生端手机与宽屏同步预览">
          <div className="here-device-column">
            <div className="here-device-label">
              手机视图 <span>375 × 812</span>
            </div>
            <div className="here-phone-outer">
              <div className="here-phone-screen">
                <div className="here-phone-notch" />
                <iframe
                  src={getDualViewportUrl("phone")}
                  title="HERE 学生端手机视图"
                  allow="geolocation"
                />
              </div>
            </div>
          </div>
          <div className="here-device-column">
            <div className="here-device-label">
              宽屏视图 <span>同一页面 · 自适应布局</span>
            </div>
            <WideViewport />
          </div>
        </section>
        <footer className="here-dual-note">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          左右视图共享真实数据和操作结果；手机单独打开时继续使用原生移动布局。
        </footer>
      </div>
    </main>
  )
}

export function DualViewportGate({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()
  const { width } = useViewport()
  const frameMode = getDualViewportMode()
  const useDualShell = isAuthenticated && !frameMode && width >= DESKTOP_BREAKPOINT

  if (!useDualShell) return <>{children}</>
  return <DualViewportHost />
}
