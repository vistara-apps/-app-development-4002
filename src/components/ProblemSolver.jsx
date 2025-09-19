import React, { useState } from 'react'
import { Calculator, ChevronRight, Play } from 'lucide-react'

const ProblemSolver = ({ problems }) => {
  const [selectedProblem, setSelectedProblem] = useState(0)
  const [showSolution, setShowSolution] = useState(false)

  if (!problems || problems.length === 0) {
    return null
  }

  const currentProblem = problems[selectedProblem]

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <Calculator className="h-5 w-5 text-purple-600" />
        </div>
        <h3 className="text-subheadline text-text-primary">Practice Problems</h3>
      </div>

      <div className="space-y-6">
        {/* Problem Statement */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-text-primary mb-2">Problem:</h4>
          <p className="text-body text-text-primary">
            {currentProblem.problem}
          </p>
        </div>

        {/* Solution Toggle */}
        <div className="text-center">
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="btn-primary flex items-center space-x-2 mx-auto"
          >
            <Play className="h-4 w-4" />
            <span>
              {showSolution ? 'Hide Solution' : 'Show Step-by-Step Solution'}
            </span>
          </button>
        </div>

        {/* Solution Steps */}
        {showSolution && (
          <div className="animate-slide-up">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-800 mb-3">Solution:</h4>
              <div className="space-y-2">
                {currentProblem.solution.split('\n').map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-200 text-green-800 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-body text-green-800">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Multiple Problems Navigation */}
        {problems.length > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <button
              onClick={() => {
                setSelectedProblem(Math.max(0, selectedProblem - 1))
                setShowSolution(false)
              }}
              disabled={selectedProblem === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            
            <span className="text-caption text-text-secondary">
              Problem {selectedProblem + 1} of {problems.length}
            </span>
            
            <button
              onClick={() => {
                setSelectedProblem(Math.min(problems.length - 1, selectedProblem + 1))
                setShowSolution(false)
              }}
              disabled={selectedProblem === problems.length - 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProblemSolver