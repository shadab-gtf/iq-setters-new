import "server-only";

interface WebhookDelivery {
  /** Environment variable holding the endpoint, e.g. CONTACT_WEBHOOK_URL. */
  envVar: string;
  /** Short name for logs, e.g. "contact". */
  scope: string;
  body: FormData;
  /** What to log in development, when nothing is delivered. Leave files out or summarise them. */
  devSummary: Record<string, unknown>;
}

/**
 * POSTs a checked form submission as multipart form data to the endpoint in `envVar` (a CRM inbox, an
 * automation webhook or your own API), with a 15 second timeout.
 *
 * Without an endpoint, development logs the submission and reports success so the form can be tried end to
 * end, while production refuses: a message that is accepted and then dropped is worse than an honest error.
 */
export async function postToWebhook({ envVar, scope, body, devSummary }: WebhookDelivery): Promise<boolean> {
  const endpoint = process.env[envVar];

  if (!endpoint) {
    if (process.env.NODE_ENV === "production") {
      console.error(`[${scope}] ${envVar} is not set, so the submission could not be delivered.`);
      return false;
    }
    console.info(`[${scope}] Submission received (development, not delivered):`, devSummary);
    return true;
  }

  try {
    const response = await fetch(endpoint, { method: "POST", body, signal: AbortSignal.timeout(15_000) });
    if (!response.ok) console.error(`[${scope}] Delivery failed with HTTP ${response.status}.`);
    return response.ok;
  } catch (error) {
    console.error(`[${scope}] Delivery failed:`, error);
    return false;
  }
}
