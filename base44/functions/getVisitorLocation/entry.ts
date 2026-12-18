import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { readClientIp } from '../../shared/clientIp.ts';
import { lookupIpLocation } from '../../shared/ipLocation.ts';

// Returns only the coarse location for the caller's own address, plus whether
// the owner asked for this address to be left out of the analytics. The IP
// itself is used for the lookup and never stored or returned.
export default async function (req) {
  const empty = { country: '', city: '', region: '', org: '', exclude: false };
  try {
    const base44 = createClientFromRequest(req);

    // The owner's own browsing never counts: a signed-in admin is always excluded.
    const user = await base44.auth.me().catch(() => null);
    if (user?.role === 'admin') return Response.json({ ...empty, exclude: true });

    const ip = readClientIp(req);
    if (!ip) return Response.json(empty);

    const { items } = await base44.asServiceRole.entities.AnalyticsExclusion.filter({ ip }, { limit: 1 });
    if (items.length) return Response.json({ ...empty, exclude: true });

    const location = await lookupIpLocation(ip);
    return Response.json({ ...location, exclude: false });
  } catch (error) {
    return Response.json(empty);
  }
}