"""
Flask Backend for Credit Risk Analysis
Serves API endpoint and static frontend files
"""

from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import pickle
import numpy as np
import pandas as pd
import warnings
warnings.filterwarnings('ignore')

app = Flask(__name__, static_folder='static', template_folder='templates')
CORS(app)

# Load the trained model
print("Loading model...")
try:
    with open('credit_risk_model.pkl', 'rb') as f:
        model_data = pickle.load(f)
    
    model = model_data['model']
    label_encoders = model_data['label_encoders']
    feature_names = model_data['feature_names']
    print("✓ Model loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")
    print("Please run 'python export_model.py' first to create the model file.")
    model = None

@app.route('/')
def index():
    """Serve the frontend"""
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    """Predict credit risk for given customer data"""
    
    if model is None:
        return jsonify({
            'error': 'Model not loaded. Please run export_model.py first.'
        }), 500
    
    try:
        # Get JSON data from request
        data = request.json
        
        # Create DataFrame with the input data
        input_data = pd.DataFrame([data])
        
        # Encode categorical variables
        categorical_cols = ['gender', 'owns_car', 'owns_house', 'occupation_type']
        for col in categorical_cols:
            if col in input_data.columns and col in label_encoders:
                try:
                    input_data[col] = label_encoders[col].transform(input_data[col].astype(str))
                except:
                    # If value not seen during training, use most frequent
                    input_data[col] = 0
        
        # Ensure all features are present and in correct order
        for feature in feature_names:
            if feature not in input_data.columns:
                input_data[feature] = 0
        
        input_data = input_data[feature_names]
        
        # Make prediction
        prediction = model.predict(input_data)[0]
        prediction_proba = model.predict_proba(input_data)[0]
        
        # Determine risk level
        risk_score = prediction_proba[1] * 100  # Probability of default
        
        if risk_score < 20:
            risk_level = "Very Low Risk"
            risk_color = "#10b981"  # Green
            recommendation = "Excellent credit profile. Approved for premium credit products."
        elif risk_score < 40:
            risk_level = "Low Risk"
            risk_color = "#3b82f6"  # Blue
            recommendation = "Good credit profile. Standard credit terms apply."
        elif risk_score < 60:
            risk_level = "Medium Risk"
            risk_color = "#f59e0b"  # Orange
            recommendation = "Moderate risk detected. Consider additional verification or adjusted terms."
        elif risk_score < 80:
            risk_level = "High Risk"
            risk_color = "#ef4444"  # Red
            recommendation = "High default risk. Recommend declined or secured credit options."
        else:
            risk_level = "Very High Risk"
            risk_color = "#dc2626"  # Dark Red
            recommendation = "Critical risk level. Credit application should be declined."
        
        return jsonify({
            'prediction': int(prediction),
            'risk_score': float(risk_score),
            'risk_level': risk_level,
            'risk_color': risk_color,
            'recommendation': recommendation,
            'probability_no_default': float(prediction_proba[0] * 100),
            'probability_default': float(prediction_proba[1] * 100)
        })
    
    except Exception as e:
        return jsonify({
            'error': f'Prediction error: {str(e)}'
        }), 400

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None
    })

if __name__ == '__main__':
    print("\n" + "="*50)
    print("Credit Risk Analysis - Flask Backend")
    print("="*50)
    print("Server starting on http://localhost:5000")
    print("Access the frontend at http://localhost:5000")
    print("="*50 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

