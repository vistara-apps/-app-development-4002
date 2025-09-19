import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Lightbulb, BookOpen, Target, Wrench } from 'lucide-react'

function ExplanationCard({ explanation }) {
  const [expandedSections, setExpandedSections] = useState({
    explanation: true,
    examples: true,
    problems: false
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return (
    <div className="space-y-6">
      {/* Main Explanation */}
      <div className="card">
        <div 
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('explanation')}
        >
          <div className="flex items-center space-x-3">
            <Lightbulb className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-semibold text-text-primary">Simple Explanation</h3>
          </div>
          {expandedSections.explanation ? 
            <ChevronUp className="w-5 h-5 text-text-secondary" /> : 
            <ChevronDown className="w-5 h-5 text-text-secondary" />
          }
        </div>
        
        {expandedSections.explanation && (
          <div className="mt-4 prose prose-lg max-w-none">
            <div className="text-text-primary leading-relaxed whitespace-pre-wrap">
              {explanation.simplified}
            </div>
          </div>
        )}
      </div>

      {/* Examples */}
      {explanation.examples && explanation.examples.length > 0 && (
        <div className="card">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('examples')}
          >
            <div className="flex items-center space-x-3">
              <BookOpen className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-text-primary">Real-World Examples</h3>
            </div>
            {expandedSections.examples ? 
              <ChevronUp className="w-5 h-5 text-text-secondary" /> : 
              <ChevronDown className="w-5 h-5 text-text-secondary" />
            }
          </div>
          
          {expandedSections.examples && (
            <div className="mt-4 space-y-4">
              {explanation.examples.map((example, index) => (
                <div key={index} className="border-l-4 border-accent pl-4">
                  <h4 className="font-medium text-text-primary mb-2">
                    Example {index + 1}: {example.title}
                  </h4>
                  <p className="text-text-secondary">{example.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Problem Solving */}
      {explanation.problemSolving && (
        <div className="card">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('problems')}
          >
            <div className="flex items-center space-x-3">
              <Wrench className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-text-primary">How to Use This</h3>
            </div>
            {expandedSections.problems ? 
              <ChevronUp className="w-5 h-5 text-text-secondary" /> : 
              <ChevronDown className="w-5 h-5 text-text-secondary" />
            }
          </div>
          
          {expandedSections.problems && (
            <div className="mt-4">
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <h4 className="font-medium text-blue-900 mb-2">Step-by-Step Application:</h4>
                <div className="text-blue-800 whitespace-pre-wrap">
                  {explanation.problemSolving}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ask Follow-up */}
      <div className="card bg-gray-50">
        <div className="flex items-center space-x-3 mb-3">
          <Target className="w-5 h-5 text-accent" />
          <h4 className="font-medium text-text-primary">Need More Clarification?</h4>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          You can ask specific questions about any part of this formula or concept.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="text-xs bg-white border border-gray-300 px-3 py-1 rounded-full text-text-secondary hover:bg-gray-100 transition-colors">
            What does X mean in this formula?
          </button>
          <button className="text-xs bg-white border border-gray-300 px-3 py-1 rounded-full text-text-secondary hover:bg-gray-100 transition-colors">
            Show me a worked example
          </button>
          <button className="text-xs bg-white border border-gray-300 px-3 py-1 rounded-full text-text-secondary hover:bg-gray-100 transition-colors">
            When would I use this?
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExplanationCard