import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const outputDir = path.resolve(projectRoot, process.argv[2] || "dist")
const indexPath = path.join(outputDir, "index.html")
const assetDir = path.join(projectRoot, "assets", "images")

if (!existsSync(indexPath)) {
  throw new Error(`Web export index not found: ${indexPath}`)
}

for (const asset of ["here-student-favicon.ico", "here-student-favicon.png", "here-student-apple-touch-icon.png"]) {
  const source = path.join(assetDir, asset)
  if (!existsSync(source)) throw new Error(`Student favicon asset not found: ${source}`)
}

copyFileSync(path.join(assetDir, "here-student-favicon.ico"), path.join(outputDir, "favicon.ico"))
copyFileSync(path.join(assetDir, "here-student-favicon.png"), path.join(outputDir, "favicon.png"))
copyFileSync(path.join(assetDir, "here-student-apple-touch-icon.png"), path.join(outputDir, "apple-touch-icon.png"))

let html = readFileSync(indexPath, "utf8")
html = html.replace(/<html\b[^>]*lang=["'][^"']*["'][^>]*>/i, '<html lang="zh-CN">')
html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>HERE · 学生端</title>")
html = html.replace(/<link\b[^>]*rel=["'][^"']*icon[^"']*["'][^>]*>\s*/gi, "")
html = html.replace(
  "</head>",
  `  <meta name="application-name" content="HERE 学生端" />
    <link rel="icon" href="favicon.ico?v=20261201b" sizes="any" />
    <link rel="icon" type="image/png" sizes="64x64" href="favicon.png?v=20261201b" />
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png?v=20261201b" />
  </head>`,
)

writeFileSync(indexPath, html, "utf8")
