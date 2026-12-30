/**
 * Public checkout is intentionally disabled while On Repeat defines its
 * commercial offer, deliverables and rates.
 *
 * The Stripe integration is kept intact (dependencies, environment variables,
 * API route and payment form). Flip this flag to `true` to re-enable public
 * payments once the commercial offer is ready.
 */
export const PAYMENTS_ENABLED = false;
