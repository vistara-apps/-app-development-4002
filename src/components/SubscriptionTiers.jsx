import React from 'react'
import { Check, X, Crown, Zap } from 'lucide-react'

function SubscriptionTiers({ currentTier, onUpgrade, onClose }) {
  const tiers = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$5',
      period: 'month',
      description: 'Perfect for students and casual learners',
      icon: <Zap className="w-6 h-6" />,
      features: [
        '50 queries per month',
        'Text and image input',
        'Simple explanations',
        'Real-world examples',
        'Email support'
      ],
      limitations: [
        'Limited monthly queries',
        'Standard processing speed'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: 'month',
      description: 'Unlimited access for professionals and researchers',
      icon: <Crown className="w-6 h-6" />,
      popular: true,
      features: [
        'Unlimited queries',
        'Text and image input',
        'Advanced explanations',
        'Multiple examples per concept',
        'Problem-solving guides',
        'Priority processing',
        'Priority support',
        'Formula library access'
      ],
      limitations: []
    }
  ]

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {tiers.map((tier) => (
          <div 
            key={tier.id}
            className={`relative border-2 rounded-xl p-6 ${
              tier.popular 
                ? 'border-accent bg-gradient-to-br from-accent/5 to-primary/5' 
                : 'border-gray-200 bg-white'
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                tier.popular ? 'bg-accent text-white' : 'bg-primary text-white'
              }`}>
                {tier.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-text-primary mb-2">{tier.name}</h3>
              <p className="text-text-secondary text-sm mb-4">{tier.description}</p>
              
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold text-text-primary">{tier.price}</span>
                <span className="text-text-secondary ml-1">/{tier.period}</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Included:</h4>
                <ul className="space-y-2">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                      <span className="text-text-primary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {tier.limitations.length > 0 && (
                <div>
                  <h4 className="font-semibold text-text-primary mb-2">Limitations:</h4>
                  <ul className="space-y-2">
                    {tier.limitations.map((limitation, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <X className="w-4 h-4 text-text-secondary mr-3 flex-shrink-0" />
                        <span className="text-text-secondary">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={() => onUpgrade(tier.id)}
              disabled={currentTier === tier.id}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                currentTier === tier.id
                  ? 'bg-gray-100 text-text-secondary cursor-not-allowed'
                  : tier.popular
                  ? 'bg-accent text-white hover:bg-accent/90'
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              {currentTier === tier.id ? 'Current Plan' : `Upgrade to ${tier.name}`}
            </button>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-primary transition-colors"
        >
          Maybe later
        </button>
      </div>

      <div className="text-center space-y-2">
        <p className="text-sm text-text-secondary">
          🔒 Secure payment processing • Cancel anytime • 7-day money-back guarantee
        </p>
        <p className="text-xs text-text-secondary">
          All plans include access to our growing formula library and regular feature updates.
        </p>
      </div>
    </div>
  )
}

export default SubscriptionTiers