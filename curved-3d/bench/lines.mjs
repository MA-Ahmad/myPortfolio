/**
 * Checks the section list: every large title of a page is on it, and no line goes to a title of another part.
 * node bench/lines.mjs [site…]
 */
import { launch, pick, wire } from './shared.mjs';

const sites = await pick(process.argv.slice(2));
const browser = await launch();
const one = async (site) => {
  const page = await browser.newPage({ viewport: { width: 2000, height: 1100 }, bypassCSP: true, colorScheme: 'dark' });
  try {
    await wire(page);
    await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await page.waitForTimeout(3500);
    await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d(${JSON.stringify(site.settings ?? {})}); window.opened = window.view.open();` });
    await page.waitForFunction(() => window.opened, null, { timeout: 15000 });
    await page.evaluate(() => window.opened);
    await page.waitForTimeout(5000);
    const found = await page.evaluate(() => {
      const { sections, sheet } = window.view.report();
      const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].flatMap((h) => {
        const box = h.getBoundingClientRect();
        if (!box.width || h.closest('nav,footer,dialog,[aria-hidden=true]') || getComputedStyle(h).visibility !== 'visible') return [];
        return [{ tag: h.tagName, size: Math.round(parseFloat(getComputedStyle(h).fontSize)), y: Math.round(box.top + scrollY), h: Math.round(box.height), x: Math.round(box.left - sheet.left - sheet.width / 2), text: h.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) }];
      });
      return { sections, heads, sheet };
    });
    const { sections, heads, sheet } = found;
    const out = [`${site.name}: ${sections.map((s) => `${s.name} (${s.lines.length})`).join(' · ')}`];
    sections.forEach((s, i) => {
      const end = sections[i + 1]?.at ?? sheet.height;
      for (const [x, y] of s.lines) {
        if (y < s.at - 2 || y > end + 2) out.push(`  WRONG  ${s.name}: a line ends at ${y}, outside ${s.at} to ${end}`);
        const head = heads.find((h) => y > h.y && y < h.y + h.h && Math.abs(h.x - x) < 40);
        if (head && Math.abs(head.y - 24 - s.at) > 60 && head.size >= 24 && i > 0) out.push(`  title  ${s.name}: a line ends at ${head.tag} "${head.text}" (${head.size}px)`);
      }
      if (!s.lines.length) out.push(`  none   ${s.name}: no line`);
    });
    const usual = heads.filter((h) => h.tag === 'H2').map((h) => h.size).sort((a, b) => a - b);
    const least = Math.max(20, (usual[usual.length >> 1] ?? 28) * 0.72);
    const left = heads.filter((h) => h.tag !== 'H1' && h.size >= least && !sections.some((s) => Math.abs(s.at + 24 - h.y) < 60));
    if (left.length) out.push(`  off the list: ${left.slice(0, 14).map((h) => `${h.tag} ${h.size}px "${h.text}" at ${h.y}`).join(', ')}`);
    return out.join('\n');
  } catch (error) {
    return `${site.name}: ${String(error).split('\n')[0]}`;
  } finally {
    await page.close();
  }
};
const queue = [...sites];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let site = queue.shift(); site; site = queue.shift()) console.log(await one(site));
}));
await browser.close();
