import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const BASE = process.env.AUREON_URL ?? 'http://127.0.0.1:3000/'
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox'],
})

const results = []
const record = (name, detail = '') => {
  results.push({ name, detail })
  console.log(`PASS  ${name}${detail ? ` — ${detail}` : ''}`)
}

const attachErrorCapture = (page) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

const openPage = async (viewport, options = {}) => {
  const context = await browser.newContext({ viewport, ...options })
  const page = await context.newPage()
  const errors = attachErrorCapture(page)
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1800)
  return { context, page, errors }
}

// Desktop interactions
{
  const { context, page, errors } = await openPage({ width: 1440, height: 900 })

  await page.locator('.site-header__nav a[href="#engines"]').click()
  await page.waitForTimeout(800)
  const anchorTop = await page.evaluate(() => document.querySelector('#engines').getBoundingClientRect().top)
  assert(anchorTop > 90 && anchorTop < 320, `Unexpected anchor top: ${anchorTop}`)
  record('Desktop chapter navigation lands below the fixed header', `${Math.round(anchorTop)}px`)

  await page.locator('.engine-node--3').click()
  await page.waitForTimeout(550)
  assert.equal((await page.locator('.engine-detail__name h3').innerText()).trim(), 'Aur3')
  assert.equal(await page.locator('.engine-node--3').getAttribute('aria-pressed'), 'true')
  record('Aur engine explorer updates the detail panel and pressed state')

  await page.locator('.arena__tablist button').nth(1).click()
  await page.waitForTimeout(550)
  assert.equal((await page.locator('.arena__sport-name').innerText()).trim(), 'Basketball')
  assert.equal(await page.locator('.arena__tablist button').nth(1).getAttribute('aria-selected'), 'true')
  record('Multi-sport arena switches sport content and tab state')

  const annualPrice = await page.locator('.price-plan').first().locator('.price-plan__price strong').innerText()
  await page.locator('.billing-toggle button').first().click()
  await page.waitForTimeout(250)
  const monthlyPrice = await page.locator('.price-plan').first().locator('.price-plan__price strong').innerText()
  assert.notEqual(annualPrice, monthlyPrice)
  assert.equal(await page.locator('.billing-toggle button').first().getAttribute('aria-pressed'), 'true')
  record('Billing toggle updates prices and pressed state', `${annualPrice.trim()} → ${monthlyPrice.trim()}`)

  await page.locator('.podcast__episode-row').nth(2).click()
  await page.waitForTimeout(500)
  assert((await page.locator('.podcast__episode h3').innerText()).length > 0)
  await page.locator('.podcast__play-button').click()
  await page.waitForTimeout(500)
  assert(await page.locator('.podcast-dialog').isVisible())
  await page.keyboard.press('Escape')
  await page.waitForTimeout(1000)
  assert.equal(await page.locator('.podcast-dialog').count(), 0)
  record('Podcast episode selection and watch dialog open/close with Escape')

  await page.locator('#presence .presence__play').click()
  await page.waitForTimeout(500)
  assert(await page.locator('.film-dialog').isVisible())
  await page.keyboard.press('Escape')
  await page.waitForTimeout(1000)
  assert.equal(await page.locator('.film-dialog').count(), 0)
  record('Presence introduction dialog opens and closes with Escape')

  await page.locator('.chat-launcher').click()
  await page.waitForTimeout(500)
  assert(await page.locator('.chat-panel').isVisible())
  await page.getByRole('button', { name: 'Which Aur engine fits my team?' }).click()
  await page.getByRole('button', { name: 'Open the engine map' }).waitFor({ state: 'visible', timeout: 5000 })
  record('Chat accepts a suggested prompt and returns a scripted answer with an action')

  await page.getByRole('button', { name: 'Open the engine map' }).click()
  await page.waitForTimeout(1200)
  assert.equal(await page.locator('.chat-panel').count(), 0)
  const actionTargetTop = await page.evaluate(() => document.querySelector('#engines').getBoundingClientRect().top)
  assert(actionTargetTop > 80 && actionTargetTop < 320, `Unexpected chat target top: ${actionTargetTop}`)
  record('Chat contextual action closes the panel and navigates to the engine chapter')

  await page.locator('.chat-launcher').click()
  await page.waitForTimeout(450)
  await page.locator('.chat-composer input').fill('hello')
  await page.locator('.chat-composer input').press('Enter')
  await page.waitForFunction(
    () => !document.querySelector('.chat-message__bubble--typing') && document.querySelectorAll('.chat-message--aureon').length >= 3,
    null,
    { timeout: 5000 },
  )
  record('Chat supports typed messages and Enter-to-send')

  await page.locator('.chat-composer__voice').click()
  await page.waitForTimeout(2100)
  assert((await page.locator('.chat-message--user').last().innerText()).includes('Which Aur engine fits my team?'))
  record('Simulated voice input adds a user message without pretending to be live AI')

  await page.getByRole('button', { name: 'Start a new conversation' }).click()
  await page.waitForTimeout(300)
  assert.equal(await page.locator('.chat-message').count(), 1)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(1000)
  assert.equal(await page.locator('.chat-panel').count(), 0)
  record('Chat reset and Escape-to-close work')

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  assert.equal(overflow.scrollWidth, overflow.clientWidth)
  assert.deepEqual(errors, [])
  record('Desktop has no horizontal overflow or runtime errors')
  await context.close()
}

// Mobile menu and chat composition
{
  const { context, page, errors } = await openPage({ width: 390, height: 844 })

  await page.locator('.menu-trigger').click()
  await page.waitForTimeout(650)
  assert(await page.locator('#mobile-navigation').isVisible())
  assert.equal(await page.locator('.chat-launcher').evaluate((el) => getComputedStyle(el).opacity), '0')
  record('Mobile menu opens and hides the floating chat launcher')

  await page.keyboard.press('Shift+Tab')
  const wrappedFocus = await page.evaluate(() => {
    const active = document.activeElement
    return active?.closest('#mobile-navigation') !== null
  })
  assert(wrappedFocus)
  record('Mobile menu traps keyboard focus inside the dialog')

  await page.keyboard.press('Escape')
  await page.waitForTimeout(1000)
  assert.equal(await page.locator('#mobile-navigation').count(), 0)
  assert.equal(await page.evaluate(() => document.body.classList.contains('is-menu-open')), false)
  record('Mobile menu closes with Escape and restores page scrolling')

  await page.locator('.chat-launcher').click()
  await page.waitForTimeout(550)
  const chatBox = await page.locator('.chat-panel').boundingBox()
  assert(chatBox && chatBox.width === 390 && chatBox.height === 844)
  assert.equal(await page.locator('.chat-launcher').evaluate((el) => getComputedStyle(el).opacity), '0')
  record('Mobile chat occupies the full viewport and hides the launcher')

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  assert.equal(overflow.scrollWidth, overflow.clientWidth)
  assert.deepEqual(errors, [])
  record('Mobile has no horizontal overflow or runtime errors')
  await context.close()
}

// Tablet, short laptop, and reduced motion smoke checks
for (const viewport of [{ width: 768, height: 1024 }, { width: 1280, height: 720 }]) {
  const { context, page, errors } = await openPage(viewport)
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  assert.equal(overflow.scrollWidth, overflow.clientWidth)
  assert.deepEqual(errors, [])
  record(`${viewport.width}×${viewport.height} has no horizontal overflow or runtime errors`)
  await context.close()
}

{
  const { context, page, errors } = await openPage({ width: 1440, height: 900 }, { reducedMotion: 'reduce' })
  await page.locator('.engine-node--2').click()
  await page.waitForTimeout(200)
  assert.equal((await page.locator('.engine-detail__name h3').innerText()).trim(), 'Aur2')
  assert.deepEqual(errors, [])
  record('Reduced-motion mode remains fully interactive')
  await context.close()
}


// Short-viewport menu reachability
for (const viewport of [{ width: 1024, height: 768 }, { width: 844, height: 390 }, { width: 320, height: 568 }]) {
  const { context, page, errors } = await openPage(viewport)
  await page.locator('.menu-trigger').click()
  await page.waitForTimeout(650)
  const menuMetrics = await page.evaluate(() => {
    const menu = document.querySelector('.mobile-menu')
    return {
      clientHeight: menu.clientHeight,
      scrollHeight: menu.scrollHeight,
      overflowY: getComputedStyle(menu).overflowY,
    }
  })
  assert.equal(menuMetrics.overflowY, 'auto')
  assert(menuMetrics.scrollHeight >= menuMetrics.clientHeight)
  await page.locator('.mobile-menu__nav a').last().focus()
  await page.waitForTimeout(200)
  const lastLink = await page.locator('.mobile-menu__nav a').last().boundingBox()
  assert(lastLink && lastLink.y >= -1 && lastLink.y + lastLink.height <= viewport.height + 1)
  await page.locator('.mobile-menu__foot .button').scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  const menuCta = await page.locator('.mobile-menu__foot .button').boundingBox()
  assert(menuCta && menuCta.y >= -1 && menuCta.y + menuCta.height <= viewport.height + 1)
  assert.deepEqual(errors, [])
  record(`${viewport.width}×${viewport.height} mobile menu scrolls to every link and CTA`)
  await context.close()
}

// Tab semantics, arrow navigation, slider focus, and short-hero fit
{
  const { context, page, errors } = await openPage({ width: 1440, height: 900 })
  const tabSemantics = await page.evaluate(() => ({
    tabs: document.querySelectorAll('[role="tab"]').length,
    panels: document.querySelectorAll('[role="tabpanel"]').length,
    controlsResolve: [...document.querySelectorAll('[role="tab"]')].every(
      (tab) => tab.getAttribute('aria-controls') && document.getElementById(tab.getAttribute('aria-controls')),
    ),
  }))
  assert.equal(tabSemantics.tabs, 9)
  assert.equal(tabSemantics.panels, 2)
  assert(tabSemantics.controlsResolve)
  record('Both tablists expose tabpanels and resolving aria-controls')

  await page.locator('.arena__tablist button').first().focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(350)
  assert((await page.locator('.arena__tablist button[aria-selected="true"]').innerText()).toLowerCase().includes('basketball'))
  await page.locator('.lab__mode').first().focus()
  await page.keyboard.press('ArrowDown')
  await page.waitForTimeout(350)
  assert((await page.locator('.lab__mode[aria-selected="true"]').innerText()).toLowerCase().includes('understand'))
  record('Arena and analysis tabs support arrow-key navigation')

  await page.locator('.lab__range').focus()
  const rangeFocus = await page.locator('.lab__range').evaluate((el) => {
    const style = getComputedStyle(el)
    return { style: style.outlineStyle, width: style.outlineWidth }
  })
  assert.equal(rangeFocus.style, 'solid')
  assert.equal(rangeFocus.width, '2px')
  assert.deepEqual(errors, [])
  record('Analysis timeline slider has a visible keyboard focus ring')
  await context.close()
}

{
  const { context, page, errors } = await openPage({ width: 1440, height: 600 })
  const actions = await page.locator('.hero__actions').boundingBox()
  assert(actions && actions.y + actions.height <= 600)
  assert.deepEqual(errors, [])
  record('Short desktop hero keeps primary actions above the fold')
  await context.close()
}

await browser.close()
console.log(`\n${results.length} interaction checks passed.`)
