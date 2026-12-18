import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { readClientIp } from '../../shared/clientIp.ts';
import { lookupIpLocation } from '../../shared/ipLocation.ts';

const APP_URL = 'https://code-card-pro.base44.app';

// Called once per browser session by a signed-in admin. Emails the owner when a
// device or place they have not used before signs in, and remembers the device
// afterwards so the same laptop does not alert again.
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const deviceKey = String(body.device_key || '').slice(0, 300);
    if (!deviceKey) return Response.json({ error: 'device_key is required' }, { status: 400 });
    const deviceLabel = String(body.device_label || 'A device').slice(0, 60);
    const browser = String(body.browser || 'Unknown browser').slice(0, 60);

    const ip = readClientIp(req);
    const location = await lookupIpLocation(ip);
    const place = [location.city, location.region, location.country].filter(Boolean).join(', ') || 'Unknown location';
    const shortPlace = [location.city, location.country].filter(Boolean).join(', ');

    // This network is left out of the analytics for good, so the owner never sees
    // their own visits and there is no switch that would turn them back on.
    if (ip) {
      const { items: excluded } = await base44.entities.AnalyticsExclusion.filter({ ip }, { limit: 1 });
      if (!excluded.length) await base44.entities.AnalyticsExclusion.create({ ip });
    }

    const { items } = await base44.entities.KnownDevice.filter({ device_key: deviceKey }, { limit: 1 });
    const known = items[0];
    const now = new Date().toISOString();

    const isNewDevice = !known;
    const movedPlace = Boolean(known && known.location && shortPlace && known.location !== shortPlace);

    if (!isNewDevice && !movedPlace) {
      await base44.entities.KnownDevice.update(known.id, { last_seen: now });
      return Response.json({ notified: false });
    }

    await base44.asServiceRole.integrations.Core.SendEmail({
      to: user.email,
      template_name: 'SuspiciousLogin',
      category: 'transactional',
      variables: {
        device: deviceLabel,
        browser,
        location: place,
        network: location.org || 'Unknown network',
        time: new Date().toLocaleString('en-US', {
          timeZone: 'America/Los_Angeles',
          dateStyle: 'full',
          timeStyle: 'short',
        }),
        action_url: `${APP_URL}/forgot-password`,
      },
    });

    if (isNewDevice) {
      await base44.entities.KnownDevice.create({
        device_key: deviceKey,
        label: deviceLabel,
        browser,
        location: shortPlace,
        user_email: user.email,
        last_seen: now,
      });
    } else {
      await base44.entities.KnownDevice.update(known.id, {
        label: deviceLabel,
        browser,
        location: shortPlace,
        last_seen: now,
      });
    }

    return Response.json({ notified: true, new_device: isNewDevice, location: place });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}