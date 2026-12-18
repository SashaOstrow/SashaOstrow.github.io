// Coarse location for an IP address, shared by the visitor analytics and the
// unfamiliar-login alert so both describe a place the same way.
export type IpLocation = { country: string; region: string; city: string; org: string };

const EMPTY: IpLocation = { country: '', region: '', city: '', org: '' };

export const lookupIpLocation = async (ip: string): Promise<IpLocation> => {
  if (!ip) return EMPTY;
  try {
    const response = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,region,city,connection`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!response.ok) return EMPTY;

    const data = await response.json();
    if (!data || data.success === false) return EMPTY;

    // `org` is the network's registered owner: a company, a cloud host or a home provider.
    return {
      country: data.country || '',
      region: data.region || '',
      city: data.city || '',
      org: data.connection?.org || data.connection?.isp || '',
    };
  } catch (error) {
    return EMPTY;
  }
};