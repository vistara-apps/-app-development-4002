import React from 'react'
import { Calculator, Menu, User, CreditCard } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AppShell = ({ children, onNavigate, currentView }) => {
  const { user, getRemainingQueries } = useUser()

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => onNavigate('home')}
            >
              <Calculator className="h-8 w-8 text-primary" />
              <span className="text-headline text-text-primary font-bold">
                FormulaSolver
              </span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate('home')}
                className={`text-body transition-colors ${
                  currentView === 'home' 
                    ? 'text-primary font-medium' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => onNavigate('pricing')}
                className={`text-body transition-colors ${
                  currentView === 'pricing' 
                    ? 'text-primary font-medium' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Pricing
              </button>
            </nav>

            {/* User Info */}
            <div className="flex items-center space-x-4">
              {/* Query Counter */}
              <div className="hidden sm:flex items-center space-x-2 text-caption text-text-secondary">
                <span>Queries:</span>
                <span className="font-medium text-primary">
                  {getRemainingQueries()}
                </span>
              </div>

              {/* Subscription Badge */}
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                user.subscriptionTier === 'pro' 
                  ? 'bg-accent text-white' 
                  : user.subscriptionTier === 'basic'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary'
              }`}>
                {user.subscriptionTier.toUpperCase()}
              </div>

              {/* Menu Button */}
              <button className="md:hidden p-2 rounded-lg hover:bg-gray-50">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-100 bg-surface px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex space-x-6">
              <button 
                onClick={() => onNavigate('home')}
                className={`text-sm ${
                  currentView === 'home' 
                    ? 'text-primary font-medium' 
                    : 'text-text-secondary'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => onNavigate('pricing')}
                className={`text-sm ${
                  currentView === 'pricing' 
                    ? 'text-primary font-medium' 
                    : 'text-text-secondary'
                }`}
              >
                Pricing
              </button>
            </div>
            <div className="text-xs text-text-secondary">
              Queries: <span className="font-medium text-primary">{getRemainingQueries()}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-caption text-text-secondary">
            <p>© 2024 FormulaSolver. Demystifying complex formulas with AI.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell