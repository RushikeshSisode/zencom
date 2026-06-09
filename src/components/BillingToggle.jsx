import { BILLING_CYCLES, SAVINGS } from '../data/pricingData'

export default function BillingToggle({ selected, onChange }) {
  return (
    <div className="billing-toggle-wrapper">
      <div className="billing-toggle" role="group" aria-label="Billing cycle">
        {BILLING_CYCLES.map(({ key, label }) => (
          <button
            key={key}
            className={`toggle-btn${selected === key ? ' active' : ''}`}
            onClick={() => onChange(key)}
            aria-pressed={selected === key}
          >
            {label}
            {SAVINGS[key] && (
              <span className="savings-badge">Save {SAVINGS[key]}%</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
