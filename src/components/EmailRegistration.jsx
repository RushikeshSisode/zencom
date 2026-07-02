import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function EmailRegistration({ selectedPlan, billingCycle }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleRegister = async (e) => {
    e.preventDefault()

    if (!isValidEmail(email)) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }

    setStatus('loading')
    setMessage('')

    const { error } = await supabase.from('registrations').insert([
      {
        email: email.trim().toLowerCase(),
        plan: selectedPlan ?? null,
        billing_cycle: billingCycle ?? null,
        site_name: import.meta.env.VITE_SITE_NAME || 'Website 1',
      },
    ])

    if (error) {
      setStatus('error')
      setMessage(
        error.code === '23505'
          ? 'This email is already registered.'
          : 'Something went wrong. Please try again.'
      )
    } else {
      setStatus('success')
      setMessage(`You're in! We'll be in touch at ${email}.`)
      setEmail('')
    }
  }

  return (
    <section className="registration-section" id="register">
      <div className="registration-card">
        <h2 className="registration-title">Start Your Free Trial Today</h2>
        <p className="registration-subtitle">
          {selectedPlan
            ? `You selected the ${selectedPlan} plan (${billingCycle}). Enter your email to register.`
            : 'Enter your email below and we will reach out with everything you need to get started.'}
        </p>

        <form className="registration-form" onSubmit={handleRegister} noValidate>
          <div className="form-row">
            <input
              type="email"
              className="email-input"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              disabled={status === 'loading'}
              aria-label="Email address"
              required
            />
            <button
              type="submit"
              className="register-btn"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Registering…' : 'Register Today'}
            </button>
          </div>

          {message && (
            <p className={`form-message form-message--${status}`} role="alert">
              {status === 'success' ? '🎉 ' : '⚠️ '}
              {message}
            </p>
          )}
        </form>

        <p className="registration-note">No credit card required. You can Cancel anytime.</p>
      </div>
    </section>
  )
}
