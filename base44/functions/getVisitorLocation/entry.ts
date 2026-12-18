import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { readClientIp } from '../../shared/clientIp.ts';

// Returns only the coarse location for the caller's own address, plus whether
// the owner asked for this address to be left out of the analytics. The IP
// itself is used for the lookup and never stored or returned.
export default async function (req) {
  const empty = { country: '', city: '', region: '', org: '', exclude: false };
  try {
    const base44 = createClientFromRequest(req);
    const ip = readClientIp(req);
    if (!ip) return Response.json(empty);

    const { items } = await base44.asServiceRole.entities.AnalyticsExclusion.filter({ ip }, { limit: 1 });
    if (items.length) return Response.json({ ...empty, exclude: true });

    const response = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,region,city,connection`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!response.ok) return Response.json(empty);

    const data = await response.json();
    if (!data || data.success === false) return Response.json(empty);

    // `org` is the network's registered owner: a company, a cloud host or a home provider.
    return Response.json({
      country: data.country || '',
      city: data.city || '',
      region: data.region || '',
      org: data.connection?.org || data.connection?.isp || '',
      exclude: false,
    });
  } catch (error) {
    return Response.json(empty);
  }
}