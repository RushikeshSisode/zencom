export const BILLING_CYCLES = [
  { key: "monthly", label: "Monthly" },
  { key: "halfYearly", label: "Half-Yearly" },
  { key: "yearly", label: "Yearly" },
];

export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Perfect for individuals getting started",
    highlight: false,
    prices: {
      monthly: 9,
      halfYearly: 7,
      yearly: 5,
    },
    features: [
      "1 Online Store",
      "Up to 100 Products",
      "Basic Analytics",
      "2% Transaction Fee",
      "Email Support",
      "SSL Certificate",
    ],
    cta: "Get Started",
  },
  {
    id: "venture",
    name: "Venture",
    tagline: "For growing businesses ready to scale",
    highlight: false,
    prices: {
      monthly: 29,
      halfYearly: 22,
      yearly: 18,
    },
    features: [
      "3 Online Stores",
      "Up to 2,500 Products",
      "Advanced Analytics",
      "1% Transaction Fee",
      "Priority Email Support",
      "Custom Domain",
      "Abandoned Cart Recovery",
    ],
    cta: "Start Venture",
  },
  {
    id: "business",
    name: "Business",
    tagline: "Powerful tools for established sellers",
    highlight: false,
    prices: {
      monthly: 79,
      halfYearly: 60,
      yearly: 49,
    },
    features: [
      "Unlimited Stores",
      "Up to 25,000 Products",
      "Full Analytics Suite",
      "0.5% Transaction Fee",
      "Live Chat Support",
      "Custom Domain",
      "Abandoned Cart Recovery",
      "Discount & Coupon Tools",
      "Multi-Currency Support",
    ],
    cta: "Go Business",
  },
  {
    id: "unlimited",
    name: "Unlimited",
    tagline: "Best for Enterprise-grade with zero limits",
    highlight: false,
    prices: {
      monthly: 149,
      halfYearly: 112,
      yearly: 89,
    },
    features: [
      "Unlimited Stores",
      "Unlimited Products",
      "Real-time Analytics & Reports",
      "0% Transaction Fee",
      "24/7 Dedicated Support",
      "Custom Domain",
      "Abandoned Cart Recovery",
      "Advanced Discount Tools",
      "Multi-Currency & Tax Automation",
      "API Access",
      "White-Label Option",
    ],
    cta: "Go Unlimited",
  },
];

export const SAVINGS = {
  halfYearly: 20,
  yearly: 40,
};
