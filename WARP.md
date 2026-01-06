# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Credit risk analysis project using machine learning models to predict credit card defaults. The primary work is done in a Jupyter notebook that implements multiple classification models (Logistic Regression, Random Forest, Decision Tree, KNN, LightGBM, CatBoost, XGBoost) with XGBoost achieving the best performance (97% accuracy).

**Dataset**: American Express credit data from AmExpert 2021 CODELAB hackathon - 30,000 rows, 19 features (6 categorical, 13 numeric), binary target variable `credit_card_default`. Download from: https://www.kaggle.com/datasets/pradip11/amexpert-codelab-2021

## Environment Setup

**Required Environment**: `credit_analysis_DDay` (Anaconda)

Activate the environment:
```powershell
conda activate credit_analysis_DDay
```

**Key Dependencies**:
- pandas 2.3.3, numpy 1.26.4
- scikit-learn 1.7.2, imblearn (SMOTE for class imbalance)
- xgboost 3.0.5 (CUDA 12.9), catboost 1.2.7, lightgbm 4.6.0
- matplotlib 3.10.7, seaborn 0.13.2
- scorecardpy 0.1.9.7 (credit scoring utilities)
- mlxtend 0.23.4, statsmodels

Install missing packages:
```powershell
conda install -n credit_analysis_DDay <package_name> -c conda-forge
# or for pip packages:
pip install <package_name>
```

## Common Commands

### Running the Notebook

Start Jupyter:
```powershell
jupyter notebook
# or
jupyter lab
```

Open: `Credit Risk Analysis - Mai Xuan Bach.ipynb`

### Data Loading

Dataset should be placed as `train.csv` in the project root (notebook expects this path). The dataset folder currently contains only metadata.

### Working with Models

The notebook uses SMOTE for handling class imbalance (91.8% non-default, 8.12% default). All models use train-test split with standard scikit-learn APIs.

XGBoost is GPU-enabled (CUDA 12.9) for faster training on compatible hardware.

## Architecture & Workflow

### Notebook Structure

The main notebook follows a standard ML pipeline:

1. **Imports & Setup**: All necessary libraries (lines 1-250)
   - Data manipulation: pandas, numpy
   - Visualization: matplotlib, seaborn
   - Preprocessing: scikit-learn (MinMaxScaler, LabelEncoder, OneHotEncoder)
   - Models: LogisticRegression, RandomForestClassifier, DecisionTreeClassifier, KNeighborsClassifier, XGBClassifier, CatBoostClassifier, LGBMClassifier
   - Evaluation: confusion_matrix, accuracy_score, classification_report, f1_score, roc_auc_score
   - Imbalanced data: SMOTE
   - Credit scoring: scorecardpy

2. **Data Loading & EDA**: Load `train.csv`, exploratory analysis of 19 features
   - Target: `credit_card_default` (binary: 0/1)
   - Key features: credit_score, credit_limit_used(%), no_of_days_employed, age, gender, occupation_type, etc.

3. **Feature Engineering**: Handle missing values, encode categorical variables, create new features

4. **Data Preprocessing**: 
   - SMOTE for class imbalance
   - Train-test split
   - Feature scaling (MinMaxScaler)

5. **Model Training**: Train 7 different classifiers with hyperparameter tuning (GridSearchCV used)

6. **Evaluation**: Compare models using accuracy, precision, recall, F1-score, AUC-ROC

### Key Findings

- **Best Model**: XGBoost (Accuracy: 0.9734, Precision: 0.91, F1: 0.91, AUC: 0.92)
- **Important Features**: credit_score, credit_limit_used(%), no_of_days_employed
- **Least Important**: age (not significant for predicting defaults)

### Directory Structure

- `Credit Risk Analysis - Mai Xuan Bach.ipynb` - Main analysis notebook
- `dataset/` - Dataset placeholder (actual data: `train.csv` in root)
- `paper/` - Research papers/documentation
- `reference paper/` - Reference materials
- `catboost_info/` - CatBoost training logs and metadata

## Development Notes

- The project is Windows-based (Anaconda on D: drive)
- XGBoost build includes CUDA support for GPU acceleration
- No automated test suite - validation is done within the notebook through model evaluation metrics
- No linting/formatting configuration files present - standard Python conventions apply
- Data is not version controlled (CSV files should be obtained separately)

## Model Comparison Results

| Model | Accuracy |
|-------|----------|
| Logistic Regression | 0.9464 |
| Random Forest | 0.9650 |
| Decision Tree | 0.9663 |
| LightGBM | 0.9668 |
| KNN | 0.9681 |
| CatBoost | 0.9683 |
| XGBoost | 0.9734 |

