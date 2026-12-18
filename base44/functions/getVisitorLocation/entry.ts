import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const IP_HEADERS = ['cf-connecting-ip', 'x-real-ip', 'x-forwarded-for', 'x-client-ip', 'forwarded'];
const IPV4 = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/;

const readIp = (req) => {
  for (const header of IP_HEADERS) {
    const value = req.headers.get(header);
    if (!value) continue;
    const candidate = value.split(',')[0].trim().replace(/^for=/, '').replace(/^"|"$/g, '');
    if (candidate && candidate !== 'unknown') return candidate;
  }

  // Some proxies only surface the address under a header we did not name.
  for (const [, value] of req.headers.entries()) {
    const match = value.match(IPV4);
    if (match) return match[0];
  }
  return '';
};

// Returns only the coarse location for the caller's own address. The IP itself
// is used for the lookup and never stored or returned.
export default async function (req) {
  const empty = { country: '', city: '', region: '', org: '' };
  try {
    createClientFromRequest(req);
    const ip = readIp(req);
    if (!ip) return Response.json(empty);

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
    });
  } catch (error) {
    return Response.json(empty);
  }
}