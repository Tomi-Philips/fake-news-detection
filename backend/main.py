"""
FastAPI Backend for Fake News Detection System
"""
import os
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any
import uvicorn

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Fake News Detection API",
    description="BERT-based fake news detection system",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class NewsArticle(BaseModel):
    text: str

class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    is_fake: bool

# Global model variable (will be loaded on startup)
model_pipeline = None

@app.on_event("startup")
async def load_model():
    """Load the trained BERT model on startup"""
    global model_pipeline
    try:
        from src.model_inference import load_trained_model
        model_pipeline = load_trained_model()
        logger.info("Model loaded successfully")
    except Exception as e:
        logger.error(f"Failed to load model: {e}")
        # For development, we'll create a dummy pipeline
        model_pipeline = None

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Fake News Detection API is running", "status": "healthy"}

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "model_loaded": model_pipeline is not None,
        "version": "1.0.0"
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_news(article: NewsArticle):
    """Predict if a news article is fake or real"""
    if model_pipeline is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        from src.model_inference import predict_article
        result = predict_article(model_pipeline, article.text)
        
        return PredictionResponse(
            prediction=result["prediction"],
            confidence=result["confidence"],
            is_fake=result["is_fake"]
        )
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail="Prediction failed")

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
