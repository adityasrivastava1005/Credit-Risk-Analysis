# Credit Risk Analysis - Web Application

A professional web interface for predicting credit card default risk using machine learning.

## 🚀 Features

- **Interactive Form**: Easy-to-use form with 16 customer data fields
- **Real-time Prediction**: Instant credit risk assessment using XGBoost ML model (97.34% accuracy)
- **Visual Risk Meter**: Color-coded risk visualization with probability scores
- **Professional UI**: Modern gradient design with smooth animations
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 📋 Prerequisites

- **Python Environment**: `credit_analysis_DDay` (Anaconda)
- **Dataset**: `train.csv` file in project root
- All ML dependencies from the main project

## 🛠️ Setup Instructions

### Step 1: Activate Environment

```powershell
conda activate credit_analysis_DDay
```

### Step 2: Install Web Dependencies

```powershell
pip install flask flask-cors
```

Or install from requirements:
```powershell
pip install -r requirements_web.txt
```

### Step 3: Export the ML Model

First, you need to train and export the XGBoost model from your data:

```powershell
python export_model.py
```

This will:
- Load and preprocess `train.csv`
- Train the XGBoost classifier with SMOTE
- Save the model as `credit_risk_model.pkl`
- Display model accuracy

**Note**: Make sure `train.csv` is in the project root directory.

### Step 4: Start the Flask Server

```powershell
python app.py
```

The server will start on `http://localhost:5000`

### Step 5: Access the Application

Open your web browser and navigate to:
```
http://localhost:5000
```

## 📊 Using the Application

### Input Fields

The application requires 16 customer attributes:

**Personal Details:**
- Age (18-100)
- Gender (M/F)
- Owns Car (Y/N)
- Owns House (Y/N)
- Number of Children
- Total Family Members

**Employment Details:**
- Occupation Type (Core staff, Laborers, Managers, Sales staff, Unknown)
- Net Yearly Income ($)
- Days Employed
- Migrant Worker (Yes/No)

**Financial Details:**
- Yearly Debt Payments ($)
- Credit Limit ($)
- Credit Limit Used (%)
- Credit Score (300-850)
- Previous Defaults
- Default in Last 6 Months (Yes/No)

### Output

The application provides:
1. **Risk Level Badge**: Visual indicator (Very Low, Low, Medium, High, Very High)
2. **Risk Meter**: Color-coded progress bar showing default probability
3. **Probability Scores**: Exact percentages for default/no-default likelihood
4. **Recommendation**: Actionable advice based on risk assessment

### Testing Tip

Press **Ctrl+D** on the form page to auto-fill with demo data for quick testing!

## 🎨 Risk Levels

| Risk Score | Level | Color | Action |
|------------|-------|-------|--------|
| 0-20% | Very Low Risk | Green | Approve premium products |
| 20-40% | Low Risk | Blue | Standard terms |
| 40-60% | Medium Risk | Orange | Additional verification |
| 60-80% | High Risk | Red | Decline or secured options |
| 80-100% | Very High Risk | Dark Red | Decline application |

## 📁 Project Structure

```
credit-risk-analysis-using-ML/
├── app.py                          # Flask backend server
├── export_model.py                 # Model training & export script
├── credit_risk_model.pkl           # Trained XGBoost model (generated)
├── train.csv                       # Training dataset
├── templates/
│   └── index.html                  # Frontend HTML
├── static/
│   ├── style.css                   # CSS styling
│   └── script.js                   # JavaScript logic
└── requirements_web.txt            # Web dependencies
```

## 🔧 API Endpoints

### `GET /`
Serves the main web interface

### `POST /predict`
Predicts credit risk for given customer data

**Request Body:**
```json
{
  "age": 35,
  "gender": "M",
  "owns_car": "Y",
  "owns_house": "Y",
  "no_of_children": 1,
  "total_family_members": 3,
  "occupation_type": "Core staff",
  "net_yearly_income": 200000,
  "no_of_days_employed": 2000,
  "migrant_worker": 0,
  "yearly_debt_payments": 35000,
  "credit_limit": 45000,
  "credit_limit_used(%)": 35,
  "credit_score": 750,
  "prev_defaults": 0,
  "default_in_last_6months": 0
}
```

**Response:**
```json
{
  "prediction": 0,
  "risk_score": 15.23,
  "risk_level": "Very Low Risk",
  "risk_color": "#10b981",
  "recommendation": "Excellent credit profile. Approved for premium credit products.",
  "probability_no_default": 84.77,
  "probability_default": 15.23
}
```

### `GET /health`
Health check endpoint

## 🐛 Troubleshooting

### Model Not Found Error
```
Error loading model: [Errno 2] No such file or directory: 'credit_risk_model.pkl'
```
**Solution**: Run `python export_model.py` first to generate the model file.

### Dataset Not Found
```
FileNotFoundError: [Errno 2] No such file or directory: 'train.csv'
```
**Solution**: Ensure `train.csv` is in the project root directory. Download from [Kaggle](https://www.kaggle.com/datasets/pradip11/amexpert-codelab-2021) if needed.

### Port Already in Use
```
OSError: [Errno 48] Address already in use
```
**Solution**: 
- Stop other Flask apps or change port in `app.py`:
  ```python
  app.run(debug=True, host='0.0.0.0', port=5001)  # Changed to 5001
  ```

### Flask/CORS Not Installed
```
ModuleNotFoundError: No module named 'flask'
```
**Solution**: 
```powershell
pip install flask flask-cors
```

## 🔒 Security Notes

- This is a development server - **DO NOT** use in production without proper security
- Add authentication/authorization for production use
- Validate and sanitize all user inputs
- Use HTTPS in production environments
- Implement rate limiting for API endpoints

## 📈 Model Information

- **Algorithm**: XGBoost Classifier
- **Training Method**: SMOTE for class imbalance
- **Accuracy**: 97.34%
- **Precision**: 91%
- **F1-Score**: 91%
- **AUC**: 92%

## 💡 Future Enhancements

- User authentication system
- Database integration for storing predictions
- Batch prediction upload (CSV)
- Model performance monitoring dashboard
- Export prediction results to PDF
- Multi-language support

## 📝 License

This project is part of the ML Project 5th Sem - Doomsday assignment.

## 🤝 Support

For issues or questions, please refer to the main project README or contact the development team.

---

**Powered by XGBoost ML Model | Accuracy: 97.34%**

