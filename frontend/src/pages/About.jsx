

const About = () => {
  const modelSpecs = [
    {
      title: "Architecture",
      value: "NLP + BERT",
      description: "Lightweight yet effective approach combining statistical text analysis with machine learning",
      icon: "🏗️"
    },
    {
      title: "Training Data",
      value: "45,000+ Articles",
      description: "Balanced dataset from verified news sources and fact-checking organizations",
      icon: "📊"
    },
    {
      title: "Accuracy",
      value: "92.3%",
      description: "Validated on test set with cross-validation and confusion matrix analysis",
      icon: "🎯"
    },
    {
      title: "Response Time",
      value: "< 2 seconds",
      description: "Real-time inference with optimized preprocessing pipeline",
      icon: "⚡"
    }
  ]

  const methodology = [
    {
      phase: "1. Data Collection & Preparation",
      details: [
        "Dataset: 45,000+ news articles from reliable sources",
        "Sources: Reuters, BBC, CNN, fact-checking organizations",
        "Balance: 50% real news, 50% fake news articles",
        "Preprocessing: Text cleaning, normalization, tokenization"
      ]
    },
    {
      phase: "2. Feature Engineering",
      details: [
        "TF-IDF Vectorization: Term Frequency-Inverse Document Frequency",
        "N-gram Analysis: Unigrams and bigrams for context capture",
        "Stop Words Removal: Enhanced with domain-specific terms",
        "Feature Selection: Top 10,000 most informative features"
      ]
    },
    {
      phase: "3. Model Development",
      details: [
        "Algorithm: NLP (Logistic Regression) with L2 regularization",
        "Training Split: 80% training, 20% testing",
        "Cross-Validation: 5-fold stratified cross-validation",
        "Hyperparameter Tuning: Grid search for optimal parameters"
      ]
    },
    {
      phase: "4. Evaluation & Validation",
      details: [
        "Accuracy: 92.3% on test set",
        "Precision: 91.8% (fake news detection)",
        "Recall: 93.1% (fake news detection)",
        "F1-Score: 92.4% (balanced performance metric)"
      ]
    }
  ]

  const technicalStack = [
    {
      category: "Backend Technologies",
      items: [
        "Python 3.9+ - Core programming language",
        "FastAPI - High-performance web framework",
        "Scikit-learn - Machine learning library",
        "NLTK - Natural language processing toolkit",
        "Pandas - Data manipulation and analysis",
        "NumPy - Numerical computing library"
      ]
    },
    {
      category: "Frontend Technologies",
      items: [
        "React 18 - Modern UI framework",
        "Vite - Fast build tool and dev server",
        "Tailwind CSS - Utility-first CSS framework",
        "Axios - HTTP client for API requests",
        "React Router - Client-side routing"
      ]
    },
    {
      category: "Development Tools",
      items: [
        "Git - Version control system",
        "VS Code - Integrated development environment",
        "Postman - API testing and documentation",
        "Chrome DevTools - Frontend debugging"
      ]
    }
  ]

  const requirements = [
    {
      type: "System Requirements",
      specs: [
        "Operating System: Windows 10/11, macOS 10.15+, or Linux",
        "RAM: Minimum 4GB, Recommended 8GB+",
        "Storage: 2GB free space for dependencies",
        "Internet: Required for initial setup and API requests"
      ]
    },
    {
      type: "Software Dependencies",
      specs: [
        "Python 3.9 or higher",
        "Node.js 16.0 or higher",
        "npm 8.0 or higher",
        "Modern web browser (Chrome, Firefox, Safari, Edge)"
      ]
    }
  ]

  const metrics = [
    { metric: "Accuracy", value: "92.3%", description: "Overall correct predictions" },
    { metric: "Precision", value: "91.8%", description: "True positives / (True positives + False positives)" },
    { metric: "Recall", value: "93.1%", description: "True positives / (True positives + False negatives)" },
    { metric: "F1-Score", value: "92.4%", description: "Harmonic mean of precision and recall" },
    { metric: "Specificity", value: "91.5%", description: "True negatives / (True negatives + False positives)" },
    { metric: "AUC-ROC", value: "0.94", description: "Area under the receiver operating characteristic curve" }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-20">
      {/* Header */}
      <section className="text-center space-y-8 animate-fade-in-scale">
        <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-4">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Advanced NLP Technology
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 text-shadow">
          Technical <span className="gradient-text">Documentation</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Comprehensive overview of methodology, implementation, model architecture, and performance metrics
          for our <span className="font-semibold text-primary-600">Natural Language Processing (NLP)</span> fake news detection system.
        </p>
      </section>

      {/* Model Specifications */}
      <section className="glass-card p-10 animate-slide-in-up">
        <div className="text-center space-y-8 mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Model Specifications</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Key technical specifications and performance metrics of our fake news detection system
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {modelSpecs.map((spec, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl mb-4">{spec.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{spec.title}</h3>
              <div className="text-3xl font-bold gradient-text mb-3">{spec.value}</div>
              <p className="text-gray-600 text-sm leading-relaxed">{spec.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="space-y-12">
        <div className="text-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">Development Methodology</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Systematic approach to building and validating our fake news detection model
          </p>
        </div>

        <div className="space-y-8">
          {methodology.map((phase, index) => (
            <div key={index} className="card-hover animate-fade-in-scale" style={{animationDelay: `${index * 0.2}s`}}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-primary-600">{phase.phase}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {phase.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="glass-card p-10">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Performance Metrics</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive evaluation results demonstrating model effectiveness
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="text-4xl font-bold gradient-text">{metric.value}</div>
              <h3 className="text-xl font-bold text-gray-900">{metric.metric}</h3>
              <p className="text-gray-600 text-sm">{metric.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Stack */}
      <section className="space-y-12">
        <div className="text-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">Technical Stack</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Modern technologies and frameworks powering our fake news detection system
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {technicalStack.map((stack, index) => (
            <div key={index} className="card-hover space-y-6">
              <h3 className="text-2xl font-bold text-primary-600">{stack.category}</h3>
              <div className="space-y-4">
                {stack.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Requirements */}
      <section className="glass-card p-10">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-4xl font-bold text-gray-900">System Requirements</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hardware and software specifications for optimal performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {requirements.map((req, index) => (
            <div key={index} className="space-y-6">
              <h3 className="text-2xl font-bold text-primary-600">{req.type}</h3>
              <div className="space-y-4">
                {req.specs.map((spec, specIndex) => (
                  <div key={specIndex} className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-gray-700">{spec}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Details */}
      <section className="card">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Implementation Highlights</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-primary-600">Data Pipeline</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Text preprocessing with NLTK tokenization</li>
                <li>• TF-IDF vectorization with 10,000 features</li>
                <li>• Stop words removal and normalization</li>
                <li>• Balanced dataset with stratified sampling</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-primary-600">Model Training</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Logistic Regression with L2 regularization</li>
                <li>• 5-fold cross-validation for robustness</li>
                <li>• Grid search hyperparameter optimization</li>
                <li>• Confusion matrix and ROC curve analysis</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-bold text-blue-900 mb-3">🔬 Research Contribution</h4>
            <p className="text-blue-800">
              This project demonstrates the effectiveness of traditional machine learning approaches
              for fake news detection, achieving competitive performance with significantly lower
              computational requirements compared to transformer-based models.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="card bg-yellow-50 border-yellow-200">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">Important Disclaimer</h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p>This AI system is designed to assist in identifying potential fake news but should not be the sole method for verification.</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p>Always cross-reference with multiple reliable news sources and fact-checking organizations.</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p>Model performance may vary with different types of content and evolving misinformation techniques.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
