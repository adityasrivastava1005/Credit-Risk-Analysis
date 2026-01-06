"""
Script to train and export XGBoost model for credit risk prediction
Run this script after activating credit_analysis_DDay environment
"""

import pandas as pd
import numpy as np
import pickle
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from imblearn.over_sampling import SMOTE
from xgboost import XGBClassifier
import warnings
warnings.filterwarnings('ignore')

print("Loading dataset...")
# Load the data
train = pd.read_csv('train.csv')

# Drop unnecessary columns
X = train.drop(['customer_id', 'name', 'credit_card_default'], axis=1)
y = train['credit_card_default']

print("Preprocessing data...")
# Handle categorical variables
label_encoders = {}
categorical_cols = ['gender', 'owns_car', 'owns_house', 'occupation_type']

for col in categorical_cols:
    if col in X.columns:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col].astype(str))
        label_encoders[col] = le

# Handle missing values
X = X.fillna(X.median())

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

print("Applying SMOTE...")
# Apply SMOTE
smote = SMOTE(random_state=42)
X_train_balanced, y_train_balanced = smote.fit_resample(X_train, y_train)

print("Training XGBoost model...")
# Train XGBoost model
xgb_model = XGBClassifier(
    n_estimators=100,
    max_depth=6,
    learning_rate=0.1,
    random_state=42,
    eval_metric='logloss'
)

xgb_model.fit(X_train_balanced, y_train_balanced)

# Test accuracy
accuracy = xgb_model.score(X_test, y_test)
print(f"Model Accuracy on Test Set: {accuracy:.4f}")

# Save the model and encoders
print("Saving model and encoders...")
model_data = {
    'model': xgb_model,
    'label_encoders': label_encoders,
    'feature_names': X.columns.tolist()
}

with open('credit_risk_model.pkl', 'wb') as f:
    pickle.dump(model_data, f)

print("✓ Model saved successfully as 'credit_risk_model.pkl'")
print(f"✓ Features: {X.columns.tolist()}")

