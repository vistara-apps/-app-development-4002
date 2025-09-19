import React from 'react'
import { BookOpen, User, Crown } from 'lucide-react'

function AppShell({ children, subscription }) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card">
        <div className="max-w-6xl mx-auto px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">FormulaSolver</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1 bg-primary bg-opacity-10 rounded-full">
                {subscription.tier === 'pro' && <Crown className="w-4 h-4 text-accent" />}
                <span className="text-sm font-medium text-text-primary capitalize">
                  {subscription.tier}
                </span>
                <span className="text-xs text-text-secondary">
                  {subscription.tier === 'guest' 
                    ? `${subscription.queriesUsed}/${subscription.queryLimit} queries`
                    : subscription.tier === 'basic'
                    ? `${subscription.queriesUsed}/${subscription.queryLimit} this month`
                    : 'Unlimited'
                  }
                </span>
              </div>
              
              <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-5 py-8">
          <div className="text-center text-text-secondary">
            <p>&copy; 2024 FormulaSolver. Making complex formulas simple.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell