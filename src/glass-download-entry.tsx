// Turns each [data-glass-download] wrapper into the liquid-glass GlassActionButton (bilalgursen/liquid-glass, MIT).
// The <a> inside stays as the no-JS fallback and is hidden once the glass button is on screen.
// Press: the droplet melts in, the APK download starts, and on success a red wave sweeps the page from the button.
import { createRoot } from "react-dom/client"
import { GlassActionButton } from "./components/liquid-glass/glass-action-button"

const APK = "https://github.com/ParthivPatel1058/Plagparty_mobile_app_website/releases/latest/download/PLAGPARTY.apk"
// The wave in PLAGPARTY red: deep, vivid, light, pale.
const REDS = ["#8F1220", "#E63946", "#FF8A95", "#FFE3E6"]
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
  </svg>
)

function startDownload() {
  // A real anchor click: the browser saves the file (GitHub sends it as an attachment) and the page's
  // own click listener shows the "Open the file and tap Install" toast.
  const a = document.createElement("a")
  a.href = APK
  a.download = "PLAGPARTY.apk"
  document.body.appendChild(a)
  a.click()
  a.remove()
  return wait(1100)
}

document.querySelectorAll<HTMLElement>("[data-glass-download]").forEach((wrap) => {
  const fallback = wrap.querySelector("a")
  const mount = document.createElement("span")
  wrap.appendChild(mount)
  const then = wrap.dataset.after ? () => document.querySelector(wrap.dataset.after!)?.scrollIntoView({ behavior: "instant", block: "start" }) : undefined
  createRoot(mount).render(
    <GlassActionButton
      size="lg"
      material="tinted"
      className={wrap.dataset.tone === "dark" ? "bg-neutral-900 text-white" : "bg-[#E63946] text-white"}
      icon={<DownloadIcon />}
      pendingLabel="Starting download"
      successLabel="Download started"
      resetAfter={5000}
      onAction={startDownload}
      sweep={{ from: "center", colors: REDS, change: then }}
    >
      Download for Android
    </GlassActionButton>,
  )
  if (fallback) fallback.hidden = true
})
