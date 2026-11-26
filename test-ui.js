import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('test-screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function runTests() {
  console.log('Launching browser test suite for new HomeScreen sections...');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // 1. Desktop View (1280 x 900) - Redmi 12 5G frame (360x820 inner)
  console.log('1. Desktop 1280x900: Top of HomeScreen with Mood Check-in...');
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(outDir, '01-desktop-home-top.png') });
  console.log('Saved 01-desktop-home-top.png');

  // Test tapping a mood button (e.g., "Good" or "Great")
  console.log('1b. Testing Mood Check-in selection interaction...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const goodBtn = btns.find((b) => b.textContent.includes('Good'));
    if (goodBtn) goodBtn.click();
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '01b-desktop-mood-selected.png') });
  console.log('Saved 01b-desktop-mood-selected.png');

  // Scroll to Roadmap and Affirmation
  console.log('1c. Scrolling to Healing Roadmap and Daily Affirmation...');
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 380, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '01c-desktop-roadmap-affirmation.png') });
  console.log('Saved 01c-desktop-roadmap-affirmation.png');

  // Test Affirmation Heart like toggle
  console.log('1d. Testing Affirmation heart like button...');
  await page.evaluate(() => {
    const heartBtn = document.querySelector('button[aria-label="Like affirmation"]');
    if (heartBtn) heartBtn.click();
  });
  await new Promise((r) => setTimeout(r, 300));

  // Scroll to Toolkit and Meet Your Therapist (bottom of HomeScreen)
  console.log('1e. Scrolling to Toolkit and Meet Your Therapist...');
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 900, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '01e-desktop-toolkit-therapist.png') });
  console.log('Saved 01e-desktop-toolkit-therapist.png');

  // Test clicking "Message" button in TherapistCard
  console.log('1f. Clicking Message button in TherapistCard to verify navigation to Chat...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const msgBtn = btns.find((b) => b.textContent.includes('Message'));
    if (msgBtn) msgBtn.click();
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '01f-desktop-chat-nav.png') });
  console.log('Saved 01f-desktop-chat-nav.png');

  // Go back to Home
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const homeBtn = btns.find((b) => b.textContent.includes('Home'));
    if (homeBtn) homeBtn.click();
  });
  await new Promise((r) => setTimeout(r, 400));

  // 2. Mobile View: 360 x 800 (Samsung Galaxy A55 / Xiaomi 360px wide screen)
  console.log('2. Mobile View: 360x800...');
  await page.setViewport({ width: 360, height: 800, deviceScaleFactor: 2 });
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(outDir, '02-mobile-360-home-top.png') });
  console.log('Saved 02-mobile-360-home-top.png');

  // Mobile 360 scrolled to middle (Roadmap + Affirmation)
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 380, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(outDir, '02b-mobile-360-roadmap.png') });
  console.log('Saved 02b-mobile-360-roadmap.png');

  // Mobile 360 scrolled to bottom (Toolkit + Therapist)
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 900, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(outDir, '02c-mobile-360-bottom.png') });
  console.log('Saved 02c-mobile-360-bottom.png');

  await browser.close();
  console.log('All tests completed successfully!');
}

runTests().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});
