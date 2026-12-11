import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const outDir = '/tmp/aureon-qa'
await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

const results = []
const errors = []

async function openPage(viewport, label) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`${label} console: ${message.text()}`)
  })
  page.on('pageerror', (error) => errors.push(`${label} pageerror: ${error.message}`))
  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1700)
  return page
}

async function captureSection(page, id, label, viewport) {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded()
  await page.waitForTimeout(650)
  await page.screenshot({ path: `${outDir}/${label}.png` })
  const info = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }))
  results.push({ label, viewport, ...info })
}

const desktop = await openPage({ width: 1440, height: 900 }, 'desktop')
await desktop.screenshot({ path: `${outDir}/desktop-hero.png` })
await captureSection(desktop, 'presence', 'desktop-presence', '1440x900')
await captureSection(desktop, 'perception', 'desktop-perception', '1440x900')
await captureSection(desktop, 'engines', 'desktop-engines', '1440x900')
await desktop.locator('.engine-node--3').click()
await desktop.waitForTimeout(500)
await desktop.screenshot({ path: `${outDir}/desktop-engines-aur3.png` })
await captureSection(desktop, 'sports', 'desktop-arena', '1440x900')
await desktop.locator('.arena__tablist button').nth(4).click()
await desktop.waitForTimeout(500)
await desktop.screenshot({ path: `${outDir}/desktop-arena-motorsport.png` })
await captureSection(desktop, 'signal', 'desktop-podcast', '1440x900')
await desktop.locator('.podcast__play-button').click()
await desktop.waitForTimeout(450)
await desktop.screenshot({ path: `${outDir}/desktop-podcast-dialog.png` })
await desktop.keyboard.press('Escape')
await captureSection(desktop, 'access', 'desktop-pricing', '1440x900')
await desktop.locator('.billing-toggle button').first().click()
await desktop.waitForTimeout(350)
await desktop.screenshot({ path: `${outDir}/desktop-pricing-monthly.png` })
await desktop.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
await desktop.waitForTimeout(500)
await desktop.screenshot({ path: `${outDir}/desktop-footer.png` })
await desktop.locator('.chat-launcher').click()
await desktop.waitForTimeout(500)
await desktop.locator('.chat-suggestions__list button').first().click()
await desktop.waitForTimeout(1500)
await desktop.screenshot({ path: `${outDir}/desktop-chat.png` })
results.push({
  label: 'desktop-chat-messages',
  count: await desktop.locator('.chat-message').count(),
})
await desktop.close()

const mobile = await openPage({ width: 390, height: 844 }, 'mobile')
await mobile.screenshot({ path: `${outDir}/mobile-hero.png` })
await captureSection(mobile, 'presence', 'mobile-presence', '390x844')
await captureSection(mobile, 'perception', 'mobile-perception', '390x844')
await captureSection(mobile, 'engines', 'mobile-engines', '390x844')
await captureSection(mobile, 'sports', 'mobile-arena', '390x844')
await captureSection(mobile, 'signal', 'mobile-podcast', '390x844')
await captureSection(mobile, 'access', 'mobile-pricing', '390x844')
await mobile.locator('.chat-launcher').click()
await mobile.waitForTimeout(450)
await mobile.screenshot({ path: `${outDir}/mobile-chat.png` })
await mobile.close()

await browser.close()
console.log(JSON.stringify({ results, errors }, null, 2))
