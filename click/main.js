const { app, BrowserWindow } = require('electron')

app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 800, height: 600 })
  win.webContents.on('render-process-gone', (event, details) => {
    console.log('render-process-gone', details)
  })
  await win.loadFile('index.html')

  // One ordinary click on the text.
  const { x, y } = await win.webContents.executeJavaScript(
    `(() => { const r = text.getBoundingClientRect(); return { x: Math.round(r.x + 5), y: Math.round(r.y + 5) } })()`
  )
  for (const type of ['mouseDown', 'mouseUp']) {
    win.webContents.sendInputEvent({ type, x, y, button: 'left', clickCount: 1 })
  }
  await new Promise((resolve) => setTimeout(resolve, 500))
  console.log(process.versions.electron, 'page crashed:', win.webContents.isCrashed())
})
