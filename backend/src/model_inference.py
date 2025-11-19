"""
Model inference module for fake news detection
"""
import os
import logging
import pickle
import re
import pandas as pd

logger = logging.getLogger(__name__)

class FakeNewsPredictor:
    """Inference class for fake news detection"""

    def __init__(self, model_path="models/quick_model.pkl"):
        self.model_path = model_path
        self.model = None
        self.vectorizer = None

    def clean_text(self, text):
        """Clean and preprocess text"""
        if pd.isna(text):
            return ""

        # Convert to lowercase
        text = text.lower()

        # Remove URLs, emails, and special characters
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        text = re.sub(r'\S+@\S+', '', text)
        text = re.sub(r'[^a-zA-Z\s]', '', text)
        text = re.sub(r'\s+', ' ', text).strip()

        return text

    def load_model(self):
        """Load the trained model"""
        try:
            if not os.path.exists(self.model_path):
                # Try alternative paths
                alt_paths = [
                    "models/quick_model.pkl",
                    "../models/quick_model.pkl",
                    "quick_model.pkl"
                ]

                found = False
                for alt_path in alt_paths:
                    if os.path.exists(alt_path):
                        self.model_path = alt_path
                        found = True
                        break

                if not found:
                    raise FileNotFoundError(f"Model not found at {self.model_path} or alternative paths")

            with open(self.model_path, 'rb') as f:
                model_data = pickle.load(f)

            self.vectorizer = model_data['vectorizer']
            self.model = model_data['model']

            logger.info(f"Model loaded successfully from {self.model_path}")
            return True

        except Exception as e:
            logger.error(f"Failed to load model: {e}")
            return False

    def predict(self, text):
        """
        Predict if a news article is fake or real

        Args:
            text (str): News article text

        Returns:
            dict: Prediction results
        """
        if self.model is None or self.vectorizer is None:
            raise RuntimeError("Model not loaded. Call load_model() first.")

        # Preprocess text
        cleaned_text = self.clean_text(text)

        # Vectorize
        text_vec = self.vectorizer.transform([cleaned_text])

        # Predict
        prediction = self.model.predict(text_vec)[0]
        probabilities = self.model.predict_proba(text_vec)[0]

        # Format results
        confidence = max(probabilities)
        fake_prob = probabilities[0]
        real_prob = probabilities[1]

        return {
            'prediction': 'FAKE' if prediction == 0 else 'REAL',
            'confidence': confidence,
            'is_fake': prediction == 0,
            'probabilities': {
                'fake': fake_prob,
                'real': real_prob
            },
            'raw_prediction': prediction
        }

# Global predictor instance
_predictor = None

def load_trained_model(model_path="models/quick_model.pkl"):
    """Load the trained model for inference"""
    global _predictor

    try:
        _predictor = FakeNewsPredictor(model_path)
        success = _predictor.load_model()

        if success:
            logger.info("Model loaded successfully for inference")
            return _predictor
        else:
            logger.error("Failed to load model")
            return None

    except Exception as e:
        logger.error(f"Error loading model: {e}")
        return None

def predict_article(predictor, text):
    """
    Predict if an article is fake or real

    Args:
        predictor: Loaded predictor instance
        text (str): Article text

    Returns:
        dict: Prediction results
    """
    if predictor is None:
        raise RuntimeError("Predictor not loaded")

    return predictor.predict(text)

def get_model_info():
    """Get information about the loaded model"""
    global _predictor

    if _predictor is None:
        return {"status": "not_loaded"}

    return {
        "status": "loaded",
        "model_path": _predictor.model_path,
        "model_type": "TF-IDF + Logistic Regression"
    }
