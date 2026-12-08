import { getUtmAttribution } from "@/lib/utm";
import { trackEvent } from "@/lib/analytics";

export const NEWSLETTER_CONSENT_VERSION = "newsletter-v1";

export async function subscribeNewsletter(
  email: string,
  source: "footer" | "blog",
  website = "",
): Promise<{ success: boolean; error?: string }> {
  const utm = getUtmAttribution();
  const response = await fetch("/api/newsletter.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      source,
      website,
      consent_version: NEWSLETTER_CONSENT_VERSION,
      source_url: typeof window !== "undefined" ? window.location.pathname : "",
      ...utm,
    }),
  });
  const result = (await response.json().catch(() => ({ success: false, error: "Invalid server response" }))) as {
    success: boolean;
    error?: string;
  };
  if (!response.ok || !result.success) {
    return { success: false, error: result.error || "Subscription failed" };
  }
  trackEvent("newsletter_subscribe_success", { placement: source });
  return result;
}
