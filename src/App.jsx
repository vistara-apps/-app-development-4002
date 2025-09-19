import React, { useState } from 'react'
import AppShell from './components/AppShell'
import QueryInput from './components/QueryInput'
import ExplanationCard from './components/ExplanationCard'
import SubscriptionTiers from './components/SubscriptionTiers'
import { useFormulaExplainer } from './hooks/useFormulaExplainer'
import { useSubscription } from './hooks/useSubscription'

function App() {
  const [showSubscription, setShowSubscription] = useState(false)
  const { subscription, checkLimit, upgradeSubscription } = useSubscription()
  const { explainFormula, explanation, loading, error } = useFormulaExplainer()

  const handleQuery = async (input, type) => {
    const canProceed = checkLimit()
    if (!canProceed) {
      setShowSubscription(true)
      return
    }

    await explainFormula(input, type)
  }

  const handleUpgrade = (tier) => {
    upgradeSubscription(tier)
    setShowSubscription(false)
  }

  return (
    <AppShell subscription={subscription}>
      <div className="min-h-screen bg-bg">
        <div className="max-w-6xl mx-auto px-5 py-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold text-text-primary mb-4">
              FormulaSolver
            </h1>
            <p className="text-xl font-semibold text-text-secondary max-w-2xl mx-auto">
              Instantly demystify complex formulas with AI-powered, simple explanations and real-world examples.
            </p>
          </div>

          {/* Main Input */}
          <div className="mb-8">
            <QueryInput 
              onSubmit={handleQuery}
              disabled={loading}
              subscription={subscription}
            />
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="mt-4 text-text-secondary">Analyzing your formula...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="card bg-red-50 border border-red-200 text-red-700 mb-8">
              <p className="font-medium">Error:</p>
              <p>{error}</p>
            </div>
          )}

          {/* Explanation Results */}
          {explanation && (
            <div className="animate-slide-up">
              <ExplanationCard explanation={explanation} />
            </div>
          )}

          {/* Subscription Modal */}
          {showSubscription && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-surface rounded-xl shadow-modal max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-3xl font-bold text-text-primary">
                    Upgrade to Continue
                  </h2>
                  <p className="text-text-secondary mt-2">
                    You've reached your query limit. Upgrade to unlock unlimited access.
                  </p>
                </div>
                <div className="p-6">
                  <SubscriptionTiers 
                    currentTier={subscription.tier}
                    onUpgrade={handleUpgrade}
                    onClose={() => setShowSubscription(false)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Features Section */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">⚡</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Instant Breakdown</h3>
              <p className="text-sm text-text-secondary">Complex formulas explained in simple language</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-accent text-xl">🌍</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Real Examples</h3>
              <p className="text-sm text-text-secondary">Contextual examples for practical understanding</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">🎯</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Targeted Answers</h3>
              <p className="text-sm text-text-secondary">Focused explanations for specific questions</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-accent text-xl">🔗</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Problem Solving</h3>
              <p className="text-sm text-text-secondary">Connect concepts to real problem solutions</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default App