import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { readClientIp } from '../../shared/clientIp.ts';

// Reads, adds or removes this caller's own IP from the analytics exclusion list.
// Called with no body it just reports the current state.
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Admins only' }, { status: 403 });

    const ip = readClientIp(req);
    if (!ip) return Response.json({ error: 'Could not read your IP address' }, { status: 400 });

    const body = await req.json().catch(() => ({}));
    const { exclude } = body || {};

    const { items } = await base44.asServiceRole.entities.AnalyticsExclusion.filter({ ip }, { limit: 1 });
    const listed = items.length > 0;

    if (exclude === undefined) return Response.json({ excluded: listed });

    if (exclude && !listed) {
      await base44.asServiceRole.entities.AnalyticsExclusion.create({ ip });
      return Response.json({ excluded: true });
    }
    if (!exclude && listed) {
      await base44.asServiceRole.entities.AnalyticsExclusion.deleteMany({ ip });
    }
    return Response.json({ excluded: Boolean(exclude) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}