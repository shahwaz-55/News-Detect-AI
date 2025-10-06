# **App Name**: NewsGuard AI

## Core Features:

- Data Import and Preprocessing: Allow users to import data from a CSV file containing news articles and labels. Preprocess the data by removing punctuation, converting text to lowercase, removing stopwords, and tokenizing the text.
- Feature Extraction: Extract features from the preprocessed text using TF-IDF.
- Model Training: Train a machine learning model (Logistic Regression).
- Evaluation Metrics: Evaluate the trained model using accuracy, precision, recall, and F1-score. Display these metrics in the UI.
- Visualization of frequent words: Include a visualization of the most frequently occuring words to identify potentially misleading content.
- Model Persistence: Save the trained model with joblib.
- Real-time Prediction: Provide a tool that uses the trained model to predict if newly inputted news text is REAL or FAKE. Display the prediction.

## Style Guidelines:

- Primary color: Sky blue (#87CEEB) to evoke trust and reliability.
- Background color: Light gray (#F0F0F0) for a clean, readable layout.
- Accent color: Dark red (#8B0000) to highlight potentially fake news alerts.
- Font pairing: 'Inter' (sans-serif) for both headlines and body text, offering a modern and readable feel.
- Use simple, clear icons to represent different evaluation metrics.
- Use a clean and structured layout to present information clearly. Utilize distinct sections for importing data, training the model, evaluating results, and making predictions.
- Implement subtle animations or transitions to enhance user engagement when loading data, training models, or displaying results.