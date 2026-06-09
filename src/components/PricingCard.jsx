export default function PricingCard({ plan, billingCycle, onSelect }) {
  const price = plan.prices[billingCycle]

  const cycleLabel = {
    monthly: 'mo',
    halfYearly: 'mo',
    yearly: 'mo',
  }[billingCycle]

  const billedNote = {
    monthly: null,
    halfYearly: 'Billed every 6 months',
    yearly: 'Billed annually',
  }[billingCycle]

  return (
    <div className={`pricing-card${plan.highlight ? ' pricing-card--featured' : ''}`}>
      {plan.badge && <div className="plan-badge">{plan.badge}</div>}

      <div className="plan-header">
        <h3 className="plan-name">{plan.name}</h3>
        <p className="plan-tagline">{plan.tagline}</p>
      </div>

      <div className="plan-price">
        <span className="price-currency">$</span>
        <span className="price-amount">{price}</span>
        <span className="price-period">/{cycleLabel}</span>
      </div>
      {billedNote && <p className="billed-note">{billedNote}</p>}

      <button
        className={`plan-cta${plan.highlight ? ' plan-cta--featured' : ''}`}
        onClick={() => onSelect(plan)}
      >
        {plan.cta}
      </button>

      <ul className="plan-features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <span className="feature-check" aria-hidden="true">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
