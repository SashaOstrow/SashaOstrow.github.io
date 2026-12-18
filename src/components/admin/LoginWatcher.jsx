import { useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { browserLabel, deviceLabel } from "@/lib/analytics";

const CHECKED_KEY = "admin-login-checked";

// Once per browser session, tells the backend which device just signed in, so a
// device or place the owner has not used before can trigger an email alert.
export default function LoginWatcher() {
  const isAdmin = useAuth().user?.role === "admin";

  useEffect(() => {
    if (!isAdmin) return;
    try {
      if (sessionStorage.getItem(CHECKED_KEY)) return;
      sessionStorage.setItem(CHECKED_KEY, "1");
    } catch {
      // storage unavailable: check once per page load instead
    }

    const deviceKey = [
      navigator.platform || "",
      `${window.screen.width}x${window.screen.height}`,
      navigator.language || "",
      navigator.userAgent,
    ]
      .join("|")
      .slice(0, 300);

    base44.functions
      .invoke("reportAdminLogin", {
        device_key: deviceKey,
        device_label: deviceLabel(),
        browser: browserLabel(),
      })
      .catch(() => {});
  }, [isAdmin]);

  return null;
}