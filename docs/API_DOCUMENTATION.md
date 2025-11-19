# 📡 API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication
No authentication required for local development.

## Endpoints

### 1. Health Check

**GET** `/`

Returns basic API status.

**Response:**
```json
{
  "message": "Fake News Detection API is running",
  "status": "healthy"
}
```

---

### 2. Detailed Health Check

**GET** `/health`

Returns detailed API and model status.

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "version": "1.0.0"
}
```

---

### 3. Predict News Article

**POST** `/predict`

Analyzes a news article to determine if it's fake or real.

**Request Body:**
```json
{
  "text": "string (required, min 50 characters)"
}
```

**Example Request:**
```bash
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: application/json" \
     -d '{
       "text": "Scientists discover that drinking coffee can make you immortal and cure all diseases instantly."
     }'
```

**Response:**
```json
{
  "prediction": "FAKE",
  "confidence": 0.8547,
  "is_fake": true,
  "probabilities": {
    "fake": 0.8547,
    "real": 0.1453
  }
}
```

**Response Fields:**
- `prediction`: String - "FAKE" or "REAL"
- `confidence`: Float - Confidence score (0.0 to 1.0)
- `is_fake`: Boolean - True if predicted as fake
- `probabilities`: Object - Breakdown of probabilities
  - `fake`: Float - Probability of being fake (0.0 to 1.0)
  - `real`: Float - Probability of being real (0.0 to 1.0)

**Error Responses:**

**400 Bad Request** - Invalid input
```json
{
  "detail": "Text must be at least 50 characters long"
}
```

**422 Validation Error** - Missing required fields
```json
{
  "detail": [
    {
      "loc": ["body", "text"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

**500 Internal Server Error** - Prediction failed
```json
{
  "detail": "Prediction failed"
}
```

**503 Service Unavailable** - Model not loaded
```json
{
  "detail": "Model not loaded"
}
```

---

## Request/Response Examples

### Example 1: Fake News Detection

**Request:**
```json
{
  "text": "Breaking: Local grandmother discovers that turmeric can cure cancer, diabetes, and heart disease instantly. Medical professionals are baffled by this revolutionary discovery that pharmaceutical companies don't want you to know about."
}
```

**Response:**
```json
{
  "prediction": "FAKE",
  "confidence": 0.9234,
  "is_fake": true,
  "probabilities": {
    "fake": 0.9234,
    "real": 0.0766
  }
}
```

### Example 2: Real News Detection

**Request:**
```json
{
  "text": "The Federal Reserve announced today that it will maintain current interest rates at 5.25% to 5.50% following their two-day Federal Open Market Committee meeting. The decision comes amid ongoing concerns about inflation and economic growth, with officials citing the need to monitor economic indicators closely before making any future adjustments to monetary policy."
}
```

**Response:**
```json
{
  "prediction": "REAL",
  "confidence": 0.8891,
  "is_fake": false,
  "probabilities": {
    "fake": 0.1109,
    "real": 0.8891
  }
}
```

---

## Rate Limiting
No rate limiting implemented for local development.

## CORS
CORS is enabled for:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

## Error Handling

The API uses standard HTTP status codes:

- **200**: Success
- **400**: Bad Request (invalid input)
- **422**: Validation Error (missing/invalid fields)
- **500**: Internal Server Error
- **503**: Service Unavailable (model not loaded)

All error responses include a `detail` field with a human-readable error message.

## Model Information

The current model uses:
- **Algorithm**: TF-IDF + Logistic Regression
- **Training Data**: 45,000+ news articles
- **Accuracy**: 98%
- **Processing Time**: < 100ms per request
- **Max Text Length**: No hard limit (recommended < 10,000 characters)

## Interactive Documentation

FastAPI automatically generates interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI Schema**: http://localhost:8000/openapi.json

## SDK Examples

### Python
```python
import requests

response = requests.post(
    "http://localhost:8000/predict",
    json={"text": "Your news article here..."}
)
result = response.json()
print(f"Prediction: {result['prediction']}")
print(f"Confidence: {result['confidence']:.2%}")
```

### JavaScript
```javascript
const response = await fetch('http://localhost:8000/predict', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'Your news article here...'
  })
});

const result = await response.json();
console.log(`Prediction: ${result.prediction}`);
console.log(`Confidence: ${(result.confidence * 100).toFixed(1)}%`);
```

### cURL
```bash
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: application/json" \
     -d '{"text": "Your news article here..."}'
```

## Testing

Use the provided sample texts for testing:

**Fake News Samples:**
- Claims about miracle cures
- Conspiracy theories
- Sensational headlines with no sources
- Articles with emotional language and no facts

**Real News Samples:**
- Government announcements
- Financial reports
- Scientific studies with citations
- Balanced reporting with multiple sources
