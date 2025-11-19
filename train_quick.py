"""
Quick training script for fake news detection model
This script trains a smaller, faster model for demonstration purposes
"""
import os
import sys
import logging
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import pickle
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

try:
    nltk.data.find('corpora/wordnet')
except LookupError:
    nltk.download('wordnet')

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class QuickFakeNewsDetector:
    """Quick fake news detector using TF-IDF and Logistic Regression"""
    
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=5000, stop_words='english')
        self.model = LogisticRegression(random_state=42)
        self.stop_words = set(stopwords.words('english'))
        self.lemmatizer = WordNetLemmatizer()
    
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
    
    def load_data(self):
        """Load and prepare the dataset"""
        try:
            # Load datasets
            fake_df = pd.read_csv('backend/dataset/Fake.csv')
            true_df = pd.read_csv('backend/dataset/True.csv')
            
            logger.info(f"Loaded {len(fake_df)} fake articles and {len(true_df)} true articles")
            
            # Add labels
            fake_df['label'] = 0  # Fake
            true_df['label'] = 1  # True
            
            # Combine datasets
            combined_df = pd.concat([fake_df, true_df], ignore_index=True)
            
            # Create text column
            if 'title' in combined_df.columns and 'text' in combined_df.columns:
                combined_df['full_text'] = combined_df['title'].fillna('') + ' ' + combined_df['text'].fillna('')
            elif 'text' in combined_df.columns:
                combined_df['full_text'] = combined_df['text'].fillna('')
            else:
                combined_df['full_text'] = combined_df['title'].fillna('')
            
            # Clean text
            logger.info("Cleaning text data...")
            combined_df['cleaned_text'] = combined_df['full_text'].apply(self.clean_text)
            
            # Remove empty texts
            combined_df = combined_df[combined_df['cleaned_text'].str.len() > 10]
            
            # For quick training, use a subset of data
            if len(combined_df) > 10000:
                combined_df = combined_df.sample(n=10000, random_state=42)
                logger.info("Using subset of 10,000 articles for quick training")
            
            # Shuffle
            combined_df = combined_df.sample(frac=1, random_state=42).reset_index(drop=True)
            
            return combined_df['cleaned_text'].values, combined_df['label'].values
            
        except Exception as e:
            logger.error(f"Error loading data: {e}")
            return None, None
    
    def train(self, X, y):
        """Train the model"""
        logger.info("Splitting data...")
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y
        )
        
        logger.info("Vectorizing text...")
        X_train_vec = self.vectorizer.fit_transform(X_train)
        X_test_vec = self.vectorizer.transform(X_test)
        
        logger.info("Training model...")
        self.model.fit(X_train_vec, y_train)
        
        # Evaluate
        train_pred = self.model.predict(X_train_vec)
        test_pred = self.model.predict(X_test_vec)
        
        train_accuracy = accuracy_score(y_train, train_pred)
        test_accuracy = accuracy_score(y_test, test_pred)
        
        logger.info(f"Training Accuracy: {train_accuracy:.4f}")
        logger.info(f"Test Accuracy: {test_accuracy:.4f}")
        
        print("\nClassification Report:")
        print(classification_report(y_test, test_pred, target_names=['Fake', 'Real']))
        
        return test_accuracy
    
    def predict(self, text):
        """Predict if text is fake or real"""
        cleaned_text = self.clean_text(text)
        text_vec = self.vectorizer.transform([cleaned_text])
        prediction = self.model.predict(text_vec)[0]
        probability = self.model.predict_proba(text_vec)[0]
        
        return {
            'prediction': 'FAKE' if prediction == 0 else 'REAL',
            'confidence': max(probability),
            'is_fake': prediction == 0,
            'probabilities': {
                'fake': probability[0],
                'real': probability[1]
            }
        }
    
    def save_model(self, path='models/quick_model.pkl'):
        """Save the trained model"""
        os.makedirs(os.path.dirname(path), exist_ok=True)
        
        model_data = {
            'vectorizer': self.vectorizer,
            'model': self.model
        }
        
        with open(path, 'wb') as f:
            pickle.dump(model_data, f)
        
        logger.info(f"Model saved to {path}")
    
    def load_model(self, path='models/quick_model.pkl'):
        """Load a trained model"""
        try:
            with open(path, 'rb') as f:
                model_data = pickle.load(f)
            
            self.vectorizer = model_data['vectorizer']
            self.model = model_data['model']
            
            logger.info(f"Model loaded from {path}")
            return True
        except Exception as e:
            logger.error(f"Failed to load model: {e}")
            return False

def main():
    """Main training function"""
    print("🔍 Quick Fake News Detection Model Training")
    print("=" * 50)
    
    # Create detector
    detector = QuickFakeNewsDetector()
    
    # Load data
    logger.info("Loading dataset...")
    X, y = detector.load_data()
    
    if X is None:
        print("❌ Failed to load dataset. Please ensure the CSV files exist in backend/dataset/")
        return
    
    # Train model
    logger.info("Starting training...")
    accuracy = detector.train(X, y)
    
    # Save model
    detector.save_model()
    
    # Test predictions
    print("\n" + "=" * 50)
    print("🧪 Testing Sample Predictions:")
    print("=" * 50)
    
    # Test fake news sample
    fake_sample = "Scientists discover that drinking coffee can make you immortal and cure all diseases instantly."
    result = detector.predict(fake_sample)
    print(f"\nFake Sample: {result['prediction']} (confidence: {result['confidence']:.3f})")
    
    # Test real news sample
    real_sample = "The Federal Reserve announced a new monetary policy decision following their latest meeting."
    result = detector.predict(real_sample)
    print(f"Real Sample: {result['prediction']} (confidence: {result['confidence']:.3f})")
    
    print(f"\n✅ Training completed! Model accuracy: {accuracy:.3f}")
    print("📁 Model saved to models/quick_model.pkl")
    print("\n💡 You can now run the application with: python run_app.py")

if __name__ == "__main__":
    main()
