const IP_HEADERS = ['cf-connecting-ip', 'x-real-ip', 'x-forwarded-for', 'x-client-ip', 'forwarded'];
const IPV4 = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/;

// The caller's own address, read from the proxy headers the platform sets.
export const readClientIp = (req: Request): string => {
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