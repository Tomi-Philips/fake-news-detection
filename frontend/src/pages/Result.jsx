import { useLocation, Link, useNavigate } from 'react-router-dom'

const Result = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { result, originalText } = location.state || {}

  console.log('🔍 RESULT PAGE LOADED')
  console.log('Location state:', location.state)
  console.log('Result data:', result)
  console.log('Original text:', originalText)

  // Redirect if no result data
  if (!result) {
    console.log('❌ NO RESULT DATA - Showing error page')
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="card">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">❌ No Results Found</h1>
          <p className="text-gray-600 mb-6">
            No analysis results were found. This usually means the API request failed.
            <br /><br />
            <strong>Possible causes:</strong>
            <br />• Backend server is not running
            <br />• Network connection issue
            <br />• API request failed
          </p>
          <div className="space-y-4">
            <Link to="/detect" className="btn-primary block">
              🔍 Try Again
            </Link>
            <button
              onClick={() => window.open('http://localhost:8000/docs', '_blank')}
              className="btn-secondary block w-full"
            >
              🔧 Check Backend Status
            </button>
          </div>
        </div>
      </div>
    )
  }

  console.log('✅ RESULT DATA FOUND - Showing results')

  const { prediction, confidence, is_fake, probabilities = {} } = result

  // Ensure probabilities exist with default values
  const safeProbs = {
    fake: probabilities?.fake || 0,
    real: probabilities?.real || 0
  }



  const getConfidenceLevel = () => {
    if (confidence >= 0.9) return 'Very High'
    if (confidence >= 0.8) return 'High'
    if (confidence >= 0.7) return 'Moderate'
    if (confidence >= 0.6) return 'Low'
    return 'Very Low'
  }

  const getConfidenceColor = () => {
    if (confidence >= 0.8) return 'text-green-600'
    if (confidence >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }



  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-6 animate-fade-in-scale">
        <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-4">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Analysis Complete
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-shadow">
          Analysis <span className="gradient-text">Results</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Here's what our advanced NLP system discovered about your article
        </p>
      </div>

      {/* Main Result */}
      <div className={`${is_fake ? 'result-card-fake' : 'result-card-real'} text-center space-y-8 animate-slide-in-up`}>
        <div className="space-y-6">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full shadow-xl ${is_fake ? 'bg-red-500' : 'bg-green-500'}`}>
            {is_fake ? (
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            ) : (
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>

          <div>
            <h2 className={`text-4xl md:text-5xl font-bold text-shadow ${is_fake ? 'text-red-700' : 'text-green-700'}`}>
              {is_fake ? '🚨 FAKE NEWS' : '✅ REAL NEWS'}
            </h2>
            <p className={`text-xl font-semibold ${is_fake ? 'text-red-600' : 'text-green-600'}`}>
              This article appears to be {is_fake ? 'fake news' : 'legitimate news'}
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <p className="text-2xl text-gray-700 font-semibold">
              Confidence: <span className={`font-bold text-3xl ${is_fake ? 'text-red-600' : 'text-green-600'}`}>
                {(confidence * 100).toFixed(1)}%
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Confidence and Details */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Confidence Score */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Confidence Score
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Confidence Level:</span>
              <span className={`font-semibold ${getConfidenceColor()}`}>
                {getConfidenceLevel()}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Confidence</span>
                <span>{(confidence * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${confidence >= 0.8 ? 'bg-green-500' : confidence >= 0.6 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${confidence * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Probability Breakdown */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Probability Breakdown
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-danger-600">Fake News</span>
                <span>{(safeProbs.fake * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-danger-500"
                  style={{ width: `${safeProbs.fake * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-success-600">Real News</span>
                <span>{(safeProbs.real * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-success-500"
                  style={{ width: `${safeProbs.real * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Original Text */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Analyzed Text
        </h3>
        <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
          <p className="text-gray-700 whitespace-pre-wrap">
            {originalText}
          </p>
        </div>
        <div className="mt-3 text-sm text-gray-500">
          {originalText?.length} characters analyzed
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-start">
          <svg className="w-6 h-6 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <div>
            <h4 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h4>
            <p className="text-yellow-700 text-sm">
              This AI analysis is for informational purposes only and should not be the sole basis for determining 
              the authenticity of news. Always verify information through multiple reliable sources and use critical 
              thinking when evaluating news content.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <button
          onClick={() => navigate('/detect')}
          className="btn-primary text-lg px-8 py-4 group"
        >
          <svg className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Analyze Another Article
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
        <Link to="/" className="btn-secondary text-lg px-8 py-4 text-center group">
          <svg className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default Result
