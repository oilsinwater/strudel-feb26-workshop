import { chromium } from 'playwright';

async function captureScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1400, height: 1000 }
  });
  const page = await context.newPage();

  // Navigate directly to search page using hash routing
  console.log('Loading search page with hash routing...');
  await page.goto('http://localhost:5173/#/search-data-repositories');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  console.log('Capturing: search-page-overview');
  await page.screenshot({ path: 'screenshots/01-search-page-overview.png', fullPage: true });

  // The AI sidebar should be visible on the right
  // Let's focus on that area
  console.log('Capturing: ai-chat-sidebar-region');
  await page.locator('text=AI Assistant').first().screenshot({ path: 'screenshots/02-ai-sidebar-region.png' });

  // Capture the data cards area
  console.log('Capturing: data-cards-region');
  const cardsArea = page.locator('[class*="Paper"], [class*="Stack"]').first();
  await cardsArea.screenshot({ path: 'screenshots/03-data-cards-region.png' });

  // Capture with viewport centered on sidebar
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto('http://localhost:5173/#/search-data-repositories');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);

  // Scroll to show sidebar
  await page.evaluate(() => window.scrollTo(1000, 0));
  await page.waitForTimeout(500);

  console.log('Capturing: full-layout-with-sidebar');
  await page.screenshot({ path: 'screenshots/04-full-layout-sidebar.png', fullPage: true });

  await browser.close();
  console.log('Done! Screenshots in screenshots/ folder');
}

captureScreenshots().catch(console.error);
