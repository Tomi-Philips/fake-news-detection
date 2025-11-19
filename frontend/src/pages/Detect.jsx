import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Detect = () => {
  const [text, setText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!text.trim()) {
      setError('Please enter some text to analyze')
      return
    }

    if (text.trim().length < 50) {
      setError('Please enter at least 50 characters for accurate analysis')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      console.log('🔍 STARTING API REQUEST...')
      console.log('Text length:', text.trim().length)
      console.log('Making request to:', '/api/predict')

      // Try direct API call first, fallback to proxy
      let apiUrl = 'http://localhost:8000/predict';

      const response = await axios.post(apiUrl, {
        text: text.trim()
      })

      console.log('✅ API SUCCESS! Response:', response.data)
      console.log('Response type:', typeof response.data)
      console.log('Response keys:', Object.keys(response.data))
      console.log('Probabilities:', response.data.probabilities)
      console.log('Probabilities type:', typeof response.data.probabilities)

      // Validate response format
      if (!response.data.prediction || response.data.confidence === undefined) {
        throw new Error('Invalid API response format');
      }

      // Navigate to results page with the prediction data
      navigate('/result', {
        state: {
          result: response.data,
          originalText: text.trim()
        }
      })

      console.log('✅ NAVIGATION COMPLETE')

    } catch (err) {
      console.error('❌ API FAILED!')
      console.error('Error type:', err.name)
      console.error('Error code:', err.code)
      console.error('Error message:', err.message)
      console.error('Full error:', err)
      console.error('Response:', err.response)

      // ALWAYS show error, never navigate to blank result page
      let errorMessage = 'Failed to analyze the text. Please try again.'

      if (err.code === 'ERR_NETWORK') {
        errorMessage = '🔌 Cannot connect to backend server. Is it running on http://localhost:8000?'
      } else if (err.response?.status === 404) {
        errorMessage = '🔍 API endpoint not found. Check if backend is running properly.'
      } else if (err.response?.data?.detail) {
        errorMessage = `🚨 ${err.response.data.detail}`
      } else if (err.message) {
        errorMessage = `⚠️ ${err.message}`
      }

      setError(errorMessage)

      // DO NOT navigate to result page on error
      return;

    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setText('')
    setError('')
  }

  const sampleTexts = [
    {
      title: "Sample Fake News",
      text: "Scientists have discovered that drinking coffee mixed with lemon juice can cure all types of cancer within 30 days. This revolutionary breakthrough has been hidden by pharmaceutical companies for decades. The study, conducted by an unnamed university, shows 100% success rate in all patients tested."
    },
    {
      title: "Sample Real News",
      text: "The Federal Reserve announced today that it will maintain current interest rates following their two-day policy meeting. The decision comes amid ongoing concerns about inflation and economic growth. Fed Chair Jerome Powell stated that the committee will continue to monitor economic indicators closely before making any future adjustments to monetary policy."
    }
  ]

  const loadSample = (sampleText) => {
    setText(sampleText)
    setError('')
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-6 animate-fade-in-scale">
        <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-4">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          NLP-Powered Analysis
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-shadow">
          <span className="gradient-text">Fake News</span> Detection
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Paste a news article below and our advanced NLP system will analyze it to determine
          if it's likely to be <span className="font-semibold text-red-600">fake</span> or
          <span className="font-semibold text-green-600"> real</span> with 98% accuracy.
        </p>
      </div>

      {/* Main Form */}
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="newsText" className="block text-sm font-medium text-gray-700 mb-2">
              News Article Text
            </label>
            <textarea
              id="newsText"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your news article here..."
              className="textarea-field h-64"
              disabled={isLoading}
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">
                {text.length} characters (minimum 50 required)
              </span>
              {text.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-sm text-gray-500 hover:text-gray-700"
                  disabled={isLoading}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {error && (
            <div className="bg-danger-50 border border-danger-200 text-danger-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-6">
            <button
              type="submit"
              disabled={isLoading || text.trim().length < 50}
              className="btn-primary flex-1 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing with NLP...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <svg className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Analyze Article
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Sample Texts */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900 text-center">
          Try Sample Articles
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {sampleTexts.map((sample, index) => (
            <div key={index} className="card">
              <h3 className="font-semibold text-gray-900 mb-3">
                {sample.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-4">
                {sample.text}
              </p>
              <button
                onClick={() => loadSample(sample.text)}
                className="btn-secondary w-full"
                disabled={isLoading}
              >
                Use This Sample
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3">
          Tips for Better Results
        </h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li className="flex items-start">
            <svg className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Include the full article text for more accurate analysis
          </li>
          <li className="flex items-start">
            <svg className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Ensure the text is at least 50 characters long
          </li>
          <li className="flex items-start">
            <svg className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            The model works best with complete sentences and proper grammar
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Detect
