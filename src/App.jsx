import { useState } from 'react'
import Header from './components/Header'
import BillingToggle from './components/BillingToggle'
import PricingCard from './components/PricingCard'
import EmailRegistration from './components/EmailRegistration'
import { PLANS } from './data/pricingData'
import './App.css'

export default function App() {
  const [billingCycle, setBillingCycle] = useState('monthly')
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan.name)
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="hero-section">
          <div className="container hero-content">
            <p className="hero-eyebrow">Simple, transparent pricing</p>
            <h1 className="hero-title">Pick the plan that fits your store</h1>
            <p className="hero-subtitle">
              Start free. Upgrade when you're ready. No hidden fees — ever.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section className="pricing-section" id="pricing">
          <div className="container">
            <BillingToggle selected={billingCycle} onChange={setBillingCycle} />

            <div className="pricing-grid">
              {PLANS.map((plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  billingCycle={billingCycle}
                  onSelect={handleSelectPlan}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Registration */}
        <EmailRegistration selectedPlan={selectedPlan} billingCycle={billingCycle} />
      </main>

</>
  )
}
