import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import OpenAI from 'npm:openai@6.45.0';

const REFERENCE_IMAGE =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/b973c477e_greenhill-progress.png';

const PROMPT =
  'Edit this black-and-white pixel-art image. Keep only the T-Rex silhouette, the cactus, the two clouds and the ground line. Completely remove the crossed-out Wi-Fi icon and all existing text ("NO INTERNET", "TRY AGAIN LATER") and the stock watermark. Recolor every remaining pixel pure white (#FFFFFF) with crisp 1-bit pixel edges on a fully transparent background. Then add the text "Working Progress" in a bold white 8-bit pixel font, centered below the dinosaur and cactus, sitting just above the ground line.';

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e: any) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const { baseURL, token, headers } = base44.asServiceRole.aiGateway.connection();
    const client = new OpenAI({ baseURL, apiKey: token, defaultHeaders: headers, maxRetries: 0 });

    const { data } = await client.images.generate({
      model: 'gpt_image_2_5_flare',
      prompt: PROMPT,
      n: 1,
      response_format: 'url',
      aspect_ratio: '16:9',
      background: 'transparent',
      output_format: 'png',
      quality: 'high',
      reference_image_urls: [REFERENCE_IMAGE],
    } as any);

    return Response.json({ url: (data as any)[0]?.url ?? null });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}