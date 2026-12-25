import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const runs = Number(process.argv[2] ?? 10)

const once = (binary, app) =>
  new Promise((resolve) => {
    const flags = process.platform === 'linux' ? ['--no-sandbox'] : []
    const child = spawn(binary, [...flags, app], { stdio: ['ignore', 'pipe', 'inherit'] })
    let out = ''
    let answer = 'no answer'
    const timer = setTimeout(() => child.kill('SIGKILL'), 60_000)
    child.stdout.on('data', (data) => {
      out += data
      const match = out.match(/page crashed: (true|false)/)
      if (match) {
        answer = match[1] === 'true' ? 'crashed' : 'survived'
        child.kill('SIGKILL')
      }
    })
    child.on('close', () => {
      clearTimeout(timer)
      resolve(answer)
    })
  })

for (const app of ['click', 'accessibility']) {
  for (const build of ['electron41', 'electron43', 'electron44', 'electron45', 'electron46']) {
    const counts = {}
    for (let i = 0; i < runs; i++) {
      const answer = await once(require(build), app)
      counts[answer] = (counts[answer] ?? 0) + 1
    }
    console.log(`RESULT ${process.platform} ${process.arch} | ${app} | ${require(`${build}/package.json`).version} |`, JSON.stringify(counts))
  }
}
