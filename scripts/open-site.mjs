import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const root = fileURLToPath(new URL('../', import.meta.url))

async function isLinearAtlas(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1200) })
    return response.ok && /<title>[^<]*Linear Atlas/.test(await response.text())
  } catch {
    return false
  }
}

export async function startSite(port = 4173) {
  const host = '127.0.0.1'
  const url = 'http://' + host + ':' + port + '/'
  if (await isLinearAtlas(url)) return { url }

  if (!existsSync(new URL('../node_modules/vite/package.json', import.meta.url))) {
    throw new Error('缺少项目依赖。请在项目文件夹运行 npm ci。')
  }

  const { build, preview } = await import('vite')
  if (!existsSync(new URL('../dist/index.html', import.meta.url))) {
    await build({ root })
  }
  const server = await preview({ root, preview: { host, port, strictPort: true } })
  return { url, server }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const { url, server } = await startSite()
    console.log('线性图谱  ' + url)
    if (server) console.log('浏览网站时请保留此窗口。关闭窗口即可停止本次启动的网站。')
    await promisify(execFile)('powershell.exe', [
      '-NoProfile', '-Command', "Start-Process -FilePath '" + url + "'",
    ], { windowsHide: true })
  } catch (error) {
    console.error('无法自动打开线性图谱。' + error.message)
    process.exitCode = 1
  }
}
