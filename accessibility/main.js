const { app, BrowserWindow } = require('electron')

app.whenReady().then(async () => {
  app.setAccessibilitySupportEnabled(true) // comes on by itself when a screen reader runs
  const win = new BrowserWindow({ width: 800, height: 600 })
  win.webContents.on('render-process-gone', (event, details) => {
    console.log('render-process-gone', details)
  })
  await win.loadFile('index.html')
  setTimeout(() => {
    console.log(process.versions.electron, 'page crashed:', win.webContents.isCrashed())
  }, 3000)
})
