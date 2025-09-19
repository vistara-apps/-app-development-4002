import Tesseract from 'tesseract.js'

export async function extractTextFromImage(imageFile) {
  try {
    const { data: { text } } = await Tesseract.recognize(
      imageFile,
      'eng',
      {
        logger: m => console.log(m) // Optional: log progress
      }
    )
    
    // Clean up the extracted text
    const cleanedText = text
      .replace(/\n\n+/g, '\n') // Remove multiple newlines
      .replace(/^\s+|\s+$/g, '') // Trim whitespace
      .replace(/\s+/g, ' ') // Normalize spaces
    
    return cleanedText
  } catch (error) {
    console.error('OCR processing failed:', error)
    throw new Error('Failed to extract text from image')
  }
}