# 🔍 Fake News Detection System

A comprehensive NLP-powered fake news detection system built with TF-IDF/ML models, FastAPI backend, and React frontend.

## 🌟 Features

- **High Accuracy**: Achieves 98%+ accuracy using advanced natural language processing models
- **Modern UI**: Beautiful, responsive React frontend with Tailwind CSS
- **Fast API**: High-performance FastAPI backend with automatic documentation
- **Easy Setup**: Single command to run both frontend and backend
- **Real-time Detection**: Instant analysis of news articles
- **Comprehensive Analysis**: Detailed confidence scores and probability breakdowns

## 📊 Model Performance

- **Training Dataset**: 45,000+ articles (23,481 fake + 21,417 real)
- **Test Accuracy**: 98.0%
- **Precision**: 98%
- **Recall**: 98%
- **F1-Score**: 98%

## 🏗️ Architecture

```
fake_news_detection/
├── backend/                 # FastAPI + ML Model
│   ├── src/
│   │   ├── data_preprocessing.py
│   │   ├── bert_model.py
│   │   └── model_inference.py
│   ├── dataset/
│   │   ├── Fake.csv
│   │   └── True.csv
│   ├── main.py
│   └── requirements.txt
├── frontend/                # React + Tailwind
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── models/                  # Trained models
├── run_app.py              # Single run script
└── train_quick.py          # Quick training script
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8+ with pip
- Node.js 16+ with npm
- 4GB+ RAM recommended

### 1. Clone and Setup

```bash
git clone <repository-url>
cd fake_news_detection
```

### 2. Train the Model (First Time)

```bash
python train_quick.py
```

This will:
- Load and preprocess the dataset
- Train a high-accuracy model
- Save the model to `models/quick_model.pkl`
- Display performance metrics

### 3. Run the Application

```bash
python run_app.py
```

This single command will:
- Install missing dependencies
- Start the backend server (port 8000)
- Start the frontend server (port 3000)
- Open your browser automatically

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📱 Usage

1. **Navigate** to http://localhost:3000
2. **Click** "Start Detection" or go to the Detect page
3. **Paste** a news article (minimum 50 characters)
4. **Click** "Analyze Article"
5. **View** results with confidence scores and probabilities

### Sample Articles

Try these sample articles to test the system:

**Fake News Sample:**
```
Scientists have discovered that drinking coffee mixed with lemon juice can cure all types of cancer within 30 days. This revolutionary breakthrough has been hidden by pharmaceutical companies for decades.
```

**Real News Sample:**
```
The Federal Reserve announced today that it will maintain current interest rates following their two-day policy meeting. The decision comes amid ongoing concerns about inflation and economic growth.
```

## 🔧 Manual Setup

If you prefer to set up components manually:

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 🧠 Model Details

### Current Model (Quick Training)
- **Algorithm**: TF-IDF + Logistic Regression
- **Training Time**: ~2 minutes
- **Accuracy**: 98%
- **Features**: 5,000 TF-IDF features
- **Preprocessing**: Text cleaning, stopword removal, lemmatization

### Advanced Model (Optional)
- **Algorithm**: BERT-base-uncased
- **Training Time**: 1-2 hours (with GPU)
- **Expected Accuracy**: 90%+
- **Features**: 768-dimensional BERT embeddings
- **Max Sequence Length**: 512 tokens

To train the BERT model:
```bash
python backend/train_model.py
```

## 📡 API Endpoints

### Health Check
```http
GET /health
```

### Predict Article
```http
POST /predict
Content-Type: application/json

{
  "text": "Your news article text here..."
}
```

**Response:**
```json
{
  "prediction": "FAKE",
  "confidence": 0.85,
  "is_fake": true,
  "probabilities": {
    "fake": 0.85,
    "real": 0.15
  }
}
```

## 🛠️ Development

### Project Structure

- **Backend**: FastAPI with automatic OpenAPI documentation
- **Frontend**: React with Vite for fast development
- **Styling**: Tailwind CSS for modern, responsive design
- **State Management**: React hooks and context
- **API Communication**: Axios for HTTP requests

### Adding New Features

1. **Backend**: Add endpoints in `backend/main.py`
2. **Frontend**: Add components in `frontend/src/components/`
3. **Styling**: Use Tailwind classes for consistent design

## 🔍 Troubleshooting

### Common Issues

**1. Model not found error**
```bash
python train_quick.py
```

**2. Port already in use**
```bash
# Kill processes on ports 3000 and 8000
netstat -ano | findstr :3000
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**3. npm execution policy error**
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**4. Python packages missing**
```bash
pip install -r backend/requirements.txt
```

## 📈 Performance Optimization

- **Model**: Uses efficient TF-IDF vectorization
- **Backend**: Async FastAPI with automatic docs
- **Frontend**: Vite for fast builds and hot reload
- **Caching**: Model loaded once at startup

## 🔒 Security & Privacy

- No data storage: Articles are processed and discarded
- Local processing: All analysis happens on your machine
- No external API calls for prediction
- CORS configured for local development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Dataset**: Kaggle Fake News Detection Dataset
- **Models**: Hugging Face Transformers, scikit-learn
- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: FastAPI, uvicorn

---

**Built with ❤️ for fighting misinformation**
