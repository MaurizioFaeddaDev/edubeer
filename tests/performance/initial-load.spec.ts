import { test } from '@playwright/test';

// Diagnostic only: bytes the browser downloads to show the home page (no cache).
// Encoded size comes from the local preview server, so it is not the gzip size Vercel serves.
test('initial load transfer profile', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'load' });
  await page.locator('#root *').first().waitFor();
  await page.waitForLoadState('networkidle');
  const entries = await page.evaluate(() =>
    (performance.getEntriesByType('resource') as PerformanceResourceTiming[]).map(e => ({
      name: new URL(e.name).pathname.split('/').pop() ?? e.name,
      type: e.initiatorType,
      bytes: e.decodedBodySize,
    })),
  );
  const sum = (filter: (e: { name: string; type: string }) => boolean) => entries.filter(filter).reduce((n, e) => n + e.bytes, 0);
  const kb = (n: number) => Math.round(n / 1024);
  const result = {
    viewport: '390x844',
    resources: entries.length,
    scriptKB: kb(sum(e => e.name.endsWith('.js'))),
    imageKB: kb(sum(e => /\.(png|webp|avif|jpe?g|svg)$/.test(e.name))),
    totalKB: kb(sum(() => true)),
    files: entries.map(e => `${e.name} ${kb(e.bytes)}KB`),
    note: 'Decoded (uncompressed) size of every resource fetched by the home page.',
  };
  console.log(JSON.stringify(result, null, 2));
  await info.attach('load-profile', { body: JSON.stringify(result, null, 2), contentType: 'application/json' });
});
