import React from 'react'
import { Check, ArrowLeft, Crown, Zap } from 'lucide-react'
import { useUser } from '../context/UserContext'

const SubscriptionTiers = ({ onBack }) => {
  const { user, upgradeSubscription } = useUser()

  const tiers = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$5',
      period: '/month',
      description: 'Perfect for students and casual learners',
      features: [
        '50 formula explanations per month',
        'Real-world examples',
        'Basic problem solving',
        'Email support'
      ],
      icon: Zap,
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: '/month',
      description: 'Unlimited learning for professionals and researchers',
      features: [
        'Unlimited formula explanations',
        'Advanced examples & contexts',
        'Interactive problem solver',
        'Image formula recognition',
        'Priority support',
        'Export explanations'
      ],
      icon: Crown,
      popular: true
    }
  ]

  const handleUpgrade = (tierId) => {
    upgradeSubscription(tierId)
    alert(`Successfully upgraded to ${tierId.toUpperCase()} plan!`)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <button 
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-text-secondary hover:text-text-primary mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
        
        <h1 className="text-display text-text-primary mb-4">
          Choose Your Plan
        </h1>
        <p className="text-subheadline text-text-secondary">
          Unlock the full power of AI-driven formula explanations
        </p>
      </div>

      {/* Current Plan */}
      {user.subscriptionTier !== 'guest' && (
        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-medium text-blue-800">
            Current Plan: <span className="capitalize">{user.subscriptionTier}</span>
          </p>
        </div>
      )}

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {tiers.map((tier) => {
          const Icon = tier.icon
          const isCurrentPlan = user.subscriptionTier === tier.id
          
          return (
            <div
              key={tier.id}
              className={`card relative ${
                tier.popular ? 'ring-2 ring-primary' : ''
              } ${isCurrentPlan ? 'bg-blue-50 border-blue-200' : ''}`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              {isCurrentPlan && (
                <div className="absolute -top-3 right-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Current
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary bg-opacity-10 rounded-full mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-subheadline text-text-primary mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold text-text-primary">
                    {tier.price}
                  </span>
                  <span className="text-text-secondary ml-1">
                    {tier.period}
                  </span>
                </div>
                <p className="text-body text-text-secondary">
                  {tier.description}
                </p>
              </div>

              <div className="space-y-3 mb-8">
                {tier.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-body text-text-primary">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleUpgrade(tier.id)}
                disabled={isCurrentPlan}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
                  isCurrentPlan
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : tier.popular
                    ? 'bg-primary text-white hover:opacity-90 active:scale-95'
                    : 'bg-surface text-text-primary border border-gray-200 hover:bg-gray-50 active:scale-95'
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : `Choose ${tier.name}`}
              </button>
            </div>
          )
        })}
      </div>

      {/* FAQ */}
      <div className="card">
        <h3 className="text-subheadline text-text-primary mb-6 text-center">
          Frequently Asked Questions
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-text-primary mb-2">
              Can I change plans anytime?
            </h4>
            <p className="text-body text-text-secondary">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">
              What formulas are supported?
            </h4>
            <p className="text-body text-text-secondary">
              We support formulas from mathematics, physics, chemistry, engineering, and more.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">
              Is there a free trial?
            </h4>
            <p className="text-body text-text-secondary">
              Yes! You can try 3 explanations for free before choosing a plan.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">
              How accurate are the explanations?
            </h4>
            <p className="text-body text-text-secondary">
              Our AI is trained on verified academic sources and continuously improved for accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionTiers