import { useState } from 'react'
import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export function useFormulaExplainer() {
  const [explanation, setExplanation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const explainFormula = async (input, inputType = 'text') => {
    setLoading(true)
    setError(null)
    setExplanation(null)

    try {
      // If no API key is provided, use demo data
      if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        setExplanation({
          simplified: `This is a demo explanation for: "${input}"\n\nIn a real implementation, this would be a detailed, AI-generated explanation that breaks down the formula into simple, understandable terms. The explanation would cover:\n\n• What each symbol means\n• How the formula works\n• Why it's important\n• When to use it\n\nTo enable full AI functionality, add your OpenAI API key to the environment variables.`,
          examples: [
            {
              title: "Demo Example 1",
              description: "This would be a real-world example showing how this formula applies in practice."
            },
            {
              title: "Demo Example 2", 
              description: "Another practical application with specific numbers and context."
            }
          ],
          problemSolving: "Step 1: Identify the known variables\nStep 2: Substitute into the formula\nStep 3: Solve for the unknown\nStep 4: Check your answer makes sense\n\n(This is demo content - real explanations would be much more detailed and specific to your formula)"
        })
        return
      }

      const prompt = `You are an expert educator who explains complex formulas and concepts in simple, accessible language. 

Formula/Concept to explain: "${input}"
Input method: ${inputType}

Please provide a comprehensive explanation with the following structure:

1. SIMPLIFIED EXPLANATION (2-3 paragraphs):
- Break down what this formula/concept means in plain English
- Explain what each variable or component represents
- Describe the relationship between different parts
- Keep it conversational and avoid jargon

2. REAL-WORLD EXAMPLES (2-3 examples):
- Provide concrete, relatable examples of where this is used
- Include specific scenarios with context
- Show how the abstract concept applies to everyday situations

3. PROBLEM-SOLVING GUIDE:
- Step-by-step approach for using this formula/concept
- Common pitfalls to avoid
- Tips for remembering and applying it

Format your response as a JSON object with keys: "simplified", "examples" (array of objects with "title" and "description"), and "problemSolving".

Make it engaging, clear, and genuinely helpful for someone trying to understand this concept.`

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7,
      })

      const responseText = completion.choices[0]?.message?.content
      if (!responseText) {
        throw new Error('No response from AI')
      }

      try {
        const parsedResponse = JSON.parse(responseText)
        setExplanation(parsedResponse)
      } catch (parseError) {
        // If JSON parsing fails, create a structured response from the text
        setExplanation({
          simplified: responseText,
          examples: [
            {
              title: "See response above",
              description: "The AI provided a detailed explanation. For structured examples, ensure the response is in JSON format."
            }
          ],
          problemSolving: "Refer to the detailed explanation above for problem-solving guidance."
        })
      }

    } catch (err) {
      console.error('Formula explanation error:', err)
      setError(err.message || 'Failed to explain formula. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return {
    explainFormula,
    explanation,
    loading,
    error
  }
}