import React, { useState } from 'react'
import { Send, Upload, Camera, AlertCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'

const QueryInput = ({ onSubmit, loading }) => {
  const [query, setQuery] = useState('')
  const [inputType, setInputType] = useState('text') // text, image
  const [dragOver, setDragOver] = useState(false)
  const { canMakeQuery, getRemainingQueries, user } = useUser()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim() || loading) return
    
    if (!canMakeQuery()) {
      alert('Query limit reached. Please upgrade your subscription.')
      return
    }
    
    onSubmit(query, inputType)
    setQuery('')
  }

  const handleImageUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      // In a real app, this would process the image with OCR
      const mockExtractedText = "E = mc²"
      setQuery(mockExtractedText)
      setInputType('image')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleImageUpload(file)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    handleImageUpload(file)
  }

  const isDisabled = !canMakeQuery() || loading

  return (
    <div className="max-w-2xl mx-auto">
      {/* Usage Warning */}
      {user.subscriptionTier === 'guest' && getRemainingQueries() <= 1 && (
        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-orange-800">
              {getRemainingQueries() === 0 ? 'Query limit reached!' : 'Last free query!'}
            </p>
            <p className="text-sm text-orange-700 mt-1">
              Upgrade to continue using FormulaSolver with unlimited queries.
            </p>
          </div>
        </div>
      )}

      <div className="card">
        <div className="mb-6">
          <h2 className="text-subheadline text-text-primary mb-2">
            Enter a Formula or Concept
          </h2>
          <p className="text-body text-text-secondary">
            Type a formula, equation, or concept you'd like explained, or upload an image.
          </p>
        </div>

        {/* Input Type Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setInputType('text')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              inputType === 'text'
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Text Input
          </button>
          <button
            type="button"
            onClick={() => setInputType('image')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              inputType === 'image'
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Image Upload
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {inputType === 'text' ? (
            <div>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., E = mc², ∫ f(x)dx, or 'explain Newton's second law'"
                className="input-field h-32 resize-none"
                disabled={isDisabled}
              />
            </div>
          ) : (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                dragOver
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              } ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              onDragOver={(e) => {
                e.preventDefault()
                if (!isDisabled) setDragOver(true)
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-body text-text-secondary mb-2">
                Drop an image here, or click to select
              </p>
              <p className="text-caption text-text-secondary mb-4">
                PNG, JPG up to 10MB
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
                id="image-upload"
                disabled={isDisabled}
              />
              <label
                htmlFor="image-upload"
                className={`btn-secondary inline-flex items-center space-x-2 ${
                  isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                <Upload className="h-4 w-4" />
                <span>Choose File</span>
              </label>
            </div>
          )}

          {query && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-800 mb-1">Preview:</p>
              <p className="text-sm text-blue-700">{query}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!query.trim() || isDisabled}
            className={`w-full btn-primary flex items-center justify-center space-x-2 ${
              (!query.trim() || isDisabled) 
                ? 'opacity-50 cursor-not-allowed' 
                : ''
            }`}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Explain Formula</span>
              </>
            )}
          </button>
        </form>

        {/* Example Queries */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-caption text-text-secondary mb-3">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {[
              'E = mc²',
              '∫ f(x)dx',
              'F = ma',
              'PV = nRT'
            ].map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => !isDisabled && setQuery(example)}
                className={`px-3 py-1 text-sm border border-gray-200 rounded-md hover:border-primary hover:text-primary transition-colors ${
                  isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                disabled={isDisabled}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default QueryInput