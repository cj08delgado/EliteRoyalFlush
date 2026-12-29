import 'server-only'

import Stripe from 'stripe'

// STRIPE_ACCESS_TOKEN_2 is the live restricted key paired with the live
// publishable key in components/deposit-section.tsx. Fork preview
// deployments do not receive production secrets, so fall back to a
// placeholder there to let the design preview build. Production has the
// real key set, so live deposit behavior is unchanged.
export const stripe = new Stripe(process.env.STRIPE_ACCESS_TOKEN_2 || 'sk_test_preview_placeholder')

export const DEPOSIT_AMOUNT_CENTS = 20000
