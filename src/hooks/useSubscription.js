import { useState } from 'react'

export function useSubscription() {
  const [subscription, setSubscription] = useState({
    tier: 'guest', // 'guest' | 'basic' | 'pro'
    queryLimit: 3, // Guest gets 3 free queries
    queriesUsed: 0,
    monthlyReset: null
  })

  const checkLimit = () => {
    if (subscription.tier === 'pro') {
      return true // Unlimited
    }
    
    if (subscription.queriesUsed >= subscription.queryLimit) {
      return false // Hit limit
    }
    
    // Increment usage
    setSubscription(prev => ({
      ...prev,
      queriesUsed: prev.queriesUsed + 1
    }))
    
    return true
  }

  const upgradeSubscription = (newTier) => {
    let newLimits = {}
    
    switch (newTier) {
      case 'basic':
        newLimits = {
          tier: 'basic',
          queryLimit: 50,
          queriesUsed: 0,
          monthlyReset: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
        }
        break
      case 'pro':
        newLimits = {
          tier: 'pro',
          queryLimit: Infinity,
          queriesUsed: 0,
          monthlyReset: null
        }
        break
      default:
        return
    }
    
    setSubscription(prev => ({
      ...prev,
      ...newLimits
    }))

    // In a real app, this would integrate with Stripe or another payment processor
    alert(`Successfully upgraded to ${newTier.charAt(0).toUpperCase() + newTier.slice(1)} plan!`)
  }

  return {
    subscription,
    checkLimit,
    upgradeSubscription
  }
}