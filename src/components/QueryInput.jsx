import React, { useState, useRef } from 'react'
import { Send, Upload, Camera, Type } from 'lucide-react'
import { extractTextFromImage } from '../utils/ocrUtils'

function QueryInput({ onSubmit, disabled, subscription }) {
  const [input, setInput] = useState('')
  const [inputType, setInputType] = useState('text') // 'text' | 'image'
  const [processing, setProcessing] = useState(false)
  const fileInputRef = useRef(null)

  const handleTextSubmit = () => {
    if (input.trim()) {
      onSubmit(input.trim(), 'text')
      setInput('')
    }
  }

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setProcessing(true)
    try {
      const extractedText = await extractTextFromImage(file)
      if (extractedText) {
        onSubmit(extractedText, 'image')
      } else {
        alert('Could not extract text from the image. Please try a clearer image.')
      }
    } catch (error) {
      console.error('OCR Error:', error)
      alert('Error processing image. Please try again.')
    } finally {
      setProcessing(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.shiftKey === false) {
      e.preventDefault()
      handleTextSubmit()
    }
  }

  return (
    <div className="card max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-text-primary">
          What formula would you like me to explain?
        </h2>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setInputType('text')}
            className={`p-2 rounded-md transition-colors ${
              inputType === 'text' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            <Type className="w-4 h-4" />
          </button>
          <button
            onClick={() => setInputType('image')}
            className={`p-2 rounded-md transition-colors ${
              inputType === 'image' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>
      </div>

      {inputType === 'text' ? (
        <div className="space-y-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a formula or concept you'd like explained... (e.g., E=mc², quadratic formula, Newton's second law)"
            className="w-full h-32 p-4 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={disabled || processing}
          />
          
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Press Enter to submit, Shift+Enter for new line
            </p>
            <button
              onClick={handleTextSubmit}
              disabled={disabled || processing || !input.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Explain</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-primary font-medium mb-2">
              Upload an image with a formula
            </p>
            <p className="text-sm text-text-secondary mb-4">
              Take a photo or upload an image of a formula from textbooks, whiteboards, etc.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={disabled || processing}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || processing}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {processing ? 'Processing...' : 'Choose Image'}
            </button>
          </div>
          
          {subscription.tier === 'guest' && (
            <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
              <p className="text-sm text-amber-800">
                <strong>Note:</strong> Image upload is available for all users. Pro subscribers get faster processing and better accuracy.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default QueryInput