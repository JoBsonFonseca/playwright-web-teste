/* eslint-disable no-console */
const { chromium } = require('playwright');

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('https://automationpratice.com.br/checkout-one', {
    waitUntil: 'domcontentloaded',
  });

  await page.waitForTimeout(500);

  const fields = await page.$$eval('input,select,textarea,button', (els) =>
    els.map((e) => ({
      tag: e.tagName.toLowerCase(),
      id: e.id || null,
      name: e.getAttribute('name') || null,
      type: e.getAttribute('type') || null,
      placeholder: e.getAttribute('placeholder') || null,
      ariaLabel: e.getAttribute('aria-label') || null,
      text: (e.innerText || '').trim().slice(0, 60) || null,
    }))
  );

  console.log(JSON.stringify(fields, null, 2));
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

