import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import QueryInput from './components/QueryInput'
import ExplanationCard from './components/ExplanationCard'
import SubscriptionTiers from './components/SubscriptionTiers'
import ProblemSolver from './components/ProblemSolver'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [queryResult, setQueryResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleQuerySubmit = async (query, type = 'text') => {
    setLoading(true)
    try {
      // Simulate API call for demo
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockResult = {
        id: Date.now(),
        query: query,
        type: type,
        explanation: `This formula represents ${query}. In simple terms, it describes the relationship between variables where each component serves a specific mathematical purpose. The formula breaks down into several key parts that work together to solve complex problems.`,
        examples: [
          {
            title: "Real-world Application #1",
            description: "In physics, this formula is commonly used to calculate motion and acceleration in everyday scenarios."
          },
          {
            title: "Engineering Context",
            description: "Engineers apply this concept when designing systems that require precise calculations and measurements."
          },
          {
            title: "Academic Example",
            description: "Students often encounter this formula in calculus and advanced mathematics courses."
          }
        ],
        problems: [
          {
            problem: "Calculate the result when x = 5 and y = 3",
            solution: "Step 1: Substitute values\nStep 2: Apply the formula\nStep 3: Simplify the expression\nFinal answer: 42"
          }
        ],
        timestamp: new Date()
      }
      
      setQueryResult(mockResult)
      setCurrentView('results')
    } catch (error) {
      console.error('Query failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'results':
        return (
          <div className="max-w-4xl mx-auto space-y-6">
            {queryResult && (
              <>
                <ExplanationCard 
                  explanation={queryResult.explanation}
                  examples={queryResult.examples}
                  query={queryResult.query}
                />
                <ProblemSolver problems={queryResult.problems} />
              </>
            )}
            <button 
              onClick={() => setCurrentView('home')}
              className="btn-secondary"
            >
              ← New Query
            </button>
          </div>
        )
      case 'pricing':
        return <SubscriptionTiers onBack={() => setCurrentView('home')} />
      default:
        return (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-display text-text-primary mb-4">
                FormulaSolver
              </h1>
              <p className="text-subheadline text-text-secondary mb-8">
                Instantly demystify complex formulas with AI-powered explanations
              </p>
            </div>
            
            <QueryInput 
              onSubmit={handleQuerySubmit}
              loading={loading}
            />
            
            <div className="mt-16 text-center">
              <button 
                onClick={() => setCurrentView('pricing')}
                className="btn-secondary"
              >
                View Pricing Plans
              </button>
            </div>
          </div>
        )
    }
  }

  return (
    <UserProvider>
      <AppShell onNavigate={setCurrentView} currentView={currentView}>
        <div className="min-h-screen bg-bg py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {renderCurrentView()}
          </div>
        </div>
      </AppShell>
    </UserProvider>
  )
}

export default App