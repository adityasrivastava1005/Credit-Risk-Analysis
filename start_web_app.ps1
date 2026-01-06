# Quick Start Script for Credit Risk Analysis Web App
# Run this script to start the application

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Credit Risk Analysis - Web Application" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if in correct directory
if (-not (Test-Path "app.py")) {
    Write-Host "Error: app.py not found!" -ForegroundColor Red
    Write-Host "Please run this script from the project root directory." -ForegroundColor Yellow
    exit 1
}

# Check if model exists
if (-not (Test-Path "credit_risk_model.pkl")) {
    Write-Host "Warning: Model file not found!" -ForegroundColor Yellow
    Write-Host "Running export_model.py to create the model..." -ForegroundColor Yellow
    Write-Host ""
    
    # Check if train.csv exists
    if (-not (Test-Path "train.csv")) {
        Write-Host "Error: train.csv not found!" -ForegroundColor Red
        Write-Host "Please download the dataset from:" -ForegroundColor Yellow
        Write-Host "https://www.kaggle.com/datasets/pradip11/amexpert-codelab-2021" -ForegroundColor Yellow
        Write-Host "and save it as 'train.csv' in the project root." -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "Training model... This may take a few minutes." -ForegroundColor Cyan
    python export_model.py
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error: Model training failed!" -ForegroundColor Red
        exit 1
    }
    Write-Host ""
}

# Check if Flask is installed
Write-Host "Checking dependencies..." -ForegroundColor Cyan
python -c "import flask" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Flask not found. Installing dependencies..." -ForegroundColor Yellow
    pip install flask flask-cors
}

Write-Host "✓ All dependencies ready!" -ForegroundColor Green
Write-Host ""

# Start the Flask app
Write-Host "Starting Flask server..." -ForegroundColor Cyan
Write-Host "Access the application at: http://localhost:5000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

python app.py

