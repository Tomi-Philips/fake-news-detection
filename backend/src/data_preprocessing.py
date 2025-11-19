"""
Data preprocessing module for fake news detection
"""
import pandas as pd
import numpy as np
import re
import string
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from sklearn.model_selection import train_test_split
import logging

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

logger = logging.getLogger(__name__)

class DataPreprocessor:
    """Data preprocessing class for fake news detection"""
    
    def __init__(self):
        self.stop_words = set(stopwords.words('english'))
        self.lemmatizer = WordNetLemmatizer()
    
    def clean_text(self, text):
        """
        Clean and preprocess text data
        
        Args:
            text (str): Raw text to clean
            
        Returns:
            str: Cleaned text
        """
        if pd.isna(text):
            return ""
        
        # Convert to lowercase
        text = text.lower()
        
        # Remove URLs
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        
        # Remove email addresses
        text = re.sub(r'\S+@\S+', '', text)
        
        # Remove punctuation and numbers
        text = re.sub(r'[^a-zA-Z\s]', '', text)
        
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()
        
        # Remove stopwords and lemmatize
        words = text.split()
        words = [self.lemmatizer.lemmatize(word) for word in words 
                if word not in self.stop_words and len(word) > 2]
        
        return ' '.join(words)
    
    def load_and_prepare_data(self, fake_csv_path, true_csv_path):
        """
        Load and prepare the dataset from CSV files
        
        Args:
            fake_csv_path (str): Path to fake news CSV
            true_csv_path (str): Path to true news CSV
            
        Returns:
            pd.DataFrame: Prepared dataset with text and labels
        """
        try:
            # Load datasets
            fake_df = pd.read_csv(fake_csv_path)
            true_df = pd.read_csv(true_csv_path)
            
            logger.info(f"Loaded {len(fake_df)} fake articles and {len(true_df)} true articles")
            
            # Add labels
            fake_df['label'] = 0  # Fake
            true_df['label'] = 1  # True
            
            # Combine datasets
            combined_df = pd.concat([fake_df, true_df], ignore_index=True)
            
            # Create text column (combine title and text if available)
            if 'title' in combined_df.columns and 'text' in combined_df.columns:
                combined_df['full_text'] = combined_df['title'].fillna('') + ' ' + combined_df['text'].fillna('')
            elif 'text' in combined_df.columns:
                combined_df['full_text'] = combined_df['text'].fillna('')
            elif 'title' in combined_df.columns:
                combined_df['full_text'] = combined_df['title'].fillna('')
            else:
                raise ValueError("No text or title column found in the dataset")
            
            # Clean the text
            logger.info("Cleaning text data...")
            combined_df['cleaned_text'] = combined_df['full_text'].apply(self.clean_text)
            
            # Remove empty texts
            combined_df = combined_df[combined_df['cleaned_text'].str.len() > 10]
            
            # Shuffle the dataset
            combined_df = combined_df.sample(frac=1, random_state=42).reset_index(drop=True)
            
            logger.info(f"Final dataset size: {len(combined_df)} articles")
            logger.info(f"Fake articles: {sum(combined_df['label'] == 0)}")
            logger.info(f"True articles: {sum(combined_df['label'] == 1)}")
            
            return combined_df[['cleaned_text', 'label']]
            
        except Exception as e:
            logger.error(f"Error loading data: {e}")
            raise
    
    def split_data(self, df, test_size=0.2, random_state=42):
        """
        Split data into training and testing sets
        
        Args:
            df (pd.DataFrame): Dataset to split
            test_size (float): Proportion of test data
            random_state (int): Random seed
            
        Returns:
            tuple: (X_train, X_test, y_train, y_test)
        """
        X = df['cleaned_text'].values
        y = df['label'].values
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=random_state, stratify=y
        )
        
        logger.info(f"Training set size: {len(X_train)}")
        logger.info(f"Test set size: {len(X_test)}")
        
        return X_train, X_test, y_train, y_test
