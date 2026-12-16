export const PLANS = {
  free:    { name: 'Free',    priceBdt: 0,   generations: 3,   period: 'day'   },
  basic:   { name: 'Basic',   priceBdt: 99,  generations: 100, period: 'month' },
  pro:     { name: 'Pro',     priceBdt: 199, generations: 300, period: 'month' },
  premium: { name: 'Premium', priceBdt: 499, generations: 800, period: 'month' },
} as const;
export type PlanKey = keyof typeof PLANS;
