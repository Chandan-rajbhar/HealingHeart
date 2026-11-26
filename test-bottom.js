import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('test-screenshots');

async function runTests() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 360, height: 800, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // Scroll all the way to the very bottom to view Meet Your Therapist
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 2000, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '02d-mobile-360-therapist-bottom.png') });
  console.log('Saved 02d-mobile-360-therapist-bottom.png');

  // Also desktop view scrolled to bottom
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
  await page.evaluate(() => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) scrollContainer.scrollTo({ top: 2000, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '01g-desktop-therapist-bottom.png') });
  console.log('Saved 01g-desktop-therapist-bottom.png');

  await browser.close();
  console.log('Bottom scroll tests completed!');
}

runTests().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});
