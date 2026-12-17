import { createClientFromRequest } from 'npm:@base44/sdk@0.8.56';
import { Stagehand } from 'npm:@browserbasehq/stagehand@3.7.3';

const VIEW_URL = 'https://www.canva.com/design/DAHb4FPq2-U/PfePagJqc-2YKGERm49T_w/view';

export default async function (req) {
  const base44 = createClientFromRequest(req);
  const user = await base44.auth
    .me()
    .catch((e) => (e.status === 401 ? null : Promise.reject(e)));
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const pages =
    Array.isArray(body.pages) && body.pages.length
      ? body.pages.filter((n) => Number.isInteger(n) && n > 0 && n < 60).slice(0, 6)
      : [5, 6, 7, 8];
  if (!pages.length) return Response.json({ error: 'pages is required' }, { status: 400 });

  const deckUrl =
    typeof body.viewUrl === 'string' && /^https:\/\/www\.canva\.com\/design\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/view/.test(body.viewUrl)
      ? body.viewUrl.split('?')[0]
      : VIEW_URL;

  const session = await base44.asServiceRole.browser.getSession();
  let stagehand;
  try {
    const { baseURL, token, headers } = base44.asServiceRole.aiGateway.connection();
    stagehand = new Stagehand({
      env: 'LOCAL',
      localBrowserLaunchOptions: { cdpUrl: session.connectionUrl },
      model: {
        modelName: 'openai/gpt_6_luna',
        apiKey: token,
        baseURL,
        headers,
        openaiEndpointFormat: 'chat',
      },
      disablePino: true,
    });
    await stagehand.init();

    const page = stagehand.context.pages()[0];
    const url = (n) => `${deckUrl}?embed&capture=${n}#${n}`;
    const settle = () => new Promise((r) => setTimeout(r, 3500));

    // Find the deck's page aspect ratio from the first requested page.
    await page.setViewportSize({ width: 1400, height: 900 }).catch(() => {});
    await page.goto(url(pages[0]), { waitUntil: 'networkidle', timeout: 90000 });
    await settle();

    const aspect = await page.evaluate(() => {
      let best = null;
      let bestArea = 0;
      document.querySelectorAll('div').forEach((el) => {
        const style = el.getAttribute('style') || '';
        if (!/width:\s*\d+(\.\d+)?px;\s*height:\s*\d+(\.\d+)?px/.test(style)) return;
        const r = el.getBoundingClientRect();
        const area = r.width * r.height;
        if (area > bestArea) {
          bestArea = area;
          best = r.width / r.height;
        }
      });
      return best || 1.5;
    });

    const width = 1600;
    await page.setViewportSize({ width, height: Math.round(width / aspect) }).catch(() => {});

    const slides = [];
    for (const n of pages) {
      await page.goto(url(n), { waitUntil: 'networkidle', timeout: 90000 });
      await settle();
      await page.evaluate(() => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        document.querySelectorAll('*').forEach((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          const positioned = cs.position === 'fixed' || cs.position === 'absolute';
          if (!positioned) return;
          const edgeBar =
            r.height > 0 &&
            r.height < 130 &&
            r.width > vw * 0.4 &&
            (r.bottom > vh - 8 || r.top < 8);
          if (cs.position === 'fixed' || edgeBar) el.style.visibility = 'hidden';
        });
      });
      const buffer = await page.screenshot({ type: 'png' });
      const file = new File([buffer], `slide-${n}.png`, { type: 'image/png' });
      const { file_url } = await base44.asServiceRole.integrations.Core.UploadPublicFile({ file });
      slides.push({ page: n, url: file_url });
    }

    return Response.json({ slides, aspect });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  } finally {
    await stagehand?.close().catch(() => {});
    await session.end();
  }
}