# SelyaCart — Pricing Strategy & Decisions

> Status: Working pricing specification  
> Last updated: 2026-12-31  
> Currency: USD  
> Scope: Public pricing page and commercial plan design

This document is the source of truth for pricing decisions so the team does not need to reconstruct them from chat history. Items are explicitly marked **Confirmed** or **Proposed**; proposed values must not be presented as approved policy until confirmed.

## 1. Confirmed decisions

| Decision | Current choice |
|---|---|
| Free plan | **Full** — users can create a store and sell, not merely display a catalog. |
| Monetization model | **Percentage-based platform commission** on eligible sales. |
| Pricing currency | **USD** as the base pricing currency. |
| Product direction | Global, self-serve SaaS for creating and managing online stores. |

### Fee disclosure principle
SelyaCart's platform commission is separate from payment-provider processing fees (for example, Stripe or PayPal fees). The pricing page and checkout must disclose both clearly. Do not describe payment-provider fees as SelyaCart fees.

## 2. Recommended plan structure (proposed)

The following is a practical launch proposal, not yet a confirmed price list.

| Plan | Monthly price | Annual billing (effective monthly) | Suggested platform commission |
|---|---:|---:|---:|
| Free | $0 | $0 | 2.0% |
| Starter | $12 | $10 ( $120 billed yearly ) | 1.0% |
| Growth | $29 | $24 ( $288 billed yearly ) | 0.5% |
| Business | $79 | $65 ( $780 billed yearly ) | 0.25% |
| Enterprise | Custom | Custom | Negotiated |

Annual prices are shown as effective monthly prices; the annual total is charged upfront. These prices and commission rates require business approval before publication.

## 3. Proposed feature matrix

Limits below are launch recommendations and should be aligned with actual product capabilities before the pricing page is published.

| Feature / limit | Free | Starter | Growth | Business | Enterprise |
|---|---:|---:|---:|---:|---:|
| Monthly subscription | $0 | $12 | $29 | $79 | Custom |
| Products | 20 | 100 | 1,000 | 10,000 | Custom |
| Online store | 1 | 1 | 1 | Up to 3 | Custom |
| Staff accounts | 1 | 2 | 5 | 15 | Custom |
| Orders | Unlimited | Unlimited | Unlimited | Unlimited | Custom |
| Storefront and product pages | Included | Included | Included | Included | Included |
| Order management | Basic | Standard | Advanced | Advanced | Custom |
| Discount codes | Basic | Included | Included | Included | Custom |
| Custom domain | Not included | Included | Included | Included | Included |
| Remove SelyaCart branding | Not included | Not included | Included | Included | Included |
| Analytics | Basic | Standard | Advanced | Advanced | Custom |
| Integrations / API | — | Selected integrations | Expanded integrations | API access | Custom |
| Support | Community / email | Email | Priority | Priority | Dedicated |

**Full Free plan meaning:** the Free tier supports a real, usable store and real order-taking/checkout where a supported payment provider is configured. It is not a demo-only storefront. The Free tier may have lower limits and a higher SelyaCart commission.

## 4. Pricing-page requirements

- Provide a Monthly / Yearly billing switch.
- Show the annual effective monthly amount and the total charged per year.
- Label Growth as the recommended / most popular plan only if product positioning supports it.
- Explain the SelyaCart commission for each plan in plain language.
- State clearly that payment-provider processing fees are additional.
- State that taxes are calculated based on the customer's billing location where applicable.
- Include a concise FAQ covering the Free plan, commission, payment-provider fees, annual billing, upgrades, downgrades, and cancellation.
- Use USD as the base display currency. Local currency display can be added later; do not imply localized billing is available until implemented.

## 5. Product and implementation guardrails

- Do not advertise a feature as included until it exists or is committed to the launch scope.
- Do not promise payment processing availability in every country. Availability depends on supported payment providers and their country rules.
- Define the commission calculation base before implementation (recommended: eligible order subtotal after discounts, excluding taxes, shipping, refunds, and chargebacks; confirm with finance/legal).
- Define how refunds, partial refunds, disputes, and failed payments affect commission before billing implementation.
- Make commission and payment-provider fees visible before a merchant activates a plan.
- Confirm legal, tax, and payment-provider requirements for each launch market.

## 6. Open decisions requiring approval

1. Approve or revise the proposed subscription prices.
2. Approve or revise commission rates (2.0% / 1.0% / 0.5% / 0.25%).
3. Confirm product, store, and staff limits.
4. Confirm the exact commission calculation base and refund treatment.
5. Confirm which listed features are available at launch versus roadmap items.
6. Confirm annual billing and cancellation/refund policy.

## 7. Change log

- 2026-12-31 — Recorded confirmed direction: full Free plan, percentage-based commission, USD base currency. Added a clearly marked proposed tier structure for review.
