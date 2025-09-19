import React, { useState } from 'react'
import { BookOpen, Lightbulb, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react'

const ExplanationCard = ({ explanation, examples, query }) => {
  const [expandedExample, setExpandedExample] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(explanation)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Main Explanation */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-subheadline text-text-primary">Explanation</h3>
              <p className="text-caption text-text-secondary">Formula: {query}</p>
            </div>
          </div>
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Copy explanation"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4 text-text-secondary" />
            )}
          </button>
        </div>
        
        <div className="prose prose-sm max-w-none">
          <p className="text-body text-text-primary leading-relaxed">
            {explanation}
          </p>
        </div>
      </div>

      {/* Examples Section */}
      {examples && examples.length > 0 && (
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-green-100 rounded-lg">
              <Lightbulb className="h-5 w-5 text-accent" />
            </div>
            <h3 className="text-subheadline text-text-primary">Real-World Examples</h3>
          </div>

          <div className="space-y-4">
            {examples.map((example, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedExample(
                    expandedExample === index ? null : index
                  )}
                  className="w-full p-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-medium text-text-primary">
                      {example.title}
                    </h4>
                    <p className="text-sm text-text-secondary mt-1">
                      {example.description.substring(0, 80)}...
                    </p>
                  </div>
                  {expandedExample === index ? (
                    <ChevronUp className="h-4 w-4 text-text-secondary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-text-secondary flex-shrink-0" />
                  )}
                </button>
                
                {expandedExample === index && (
                  <div className="px-4 pb-4 border-t border-gray-100 bg-gray-50">
                    <p className="text-body text-text-primary pt-4">
                      {example.description}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <button className="btn-secondary flex items-center space-x-2">
          <BookOpen className="h-4 w-4" />
          <span>Ask Follow-up</span>
        </button>
        <button className="btn-secondary flex items-center space-x-2">
          <Lightbulb className="h-4 w-4" />
          <span>More Examples</span>
        </button>
      </div>
    </div>
  )
}

export default ExplanationCard