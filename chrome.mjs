import { pathToFileURL } from 'node:url'
import { setTimeout as sleep } from 'node:timers/promises'
import { install } from '@puppeteer/browsers'
import puppeteer from 'puppeteer-core'

const runs = Number(process.argv[2] ?? 10)

for (const app of ['click', 'accessibility']) {
  for (const buildId of ['156.0.8078.80', '158.0.8127.107', '160.0.8195.19']) {
    const { executablePath } = await install({ browser: 'chrome', buildId, cacheDir: 'chrome' })
    const counts = {}
    for (let i = 0; i < runs; i++) {
      const browser = await puppeteer.launch({
        executablePath,
        headless: false,
        args: ['--no-sandbox', ...(app === 'accessibility' ? ['--force-renderer-accessibility=complete'] : [])]
      })
      const page = await browser.newPage()
      let crashed = false
      page.on('error', () => { crashed = true })
      await page.goto(pathToFileURL(`${app}/index.html`).href)
      if (app === 'click') page.click('#text').catch(() => {})
      await sleep(app === 'click' ? 1500 : 4000)
      const answer = crashed ? 'crashed' : 'survived'
      counts[answer] = (counts[answer] ?? 0) + 1
      await browser.close().catch(() => {})
    }
    console.log(`RESULT chrome linux | ${app} | ${buildId} |`, JSON.stringify(counts))
  }
}
