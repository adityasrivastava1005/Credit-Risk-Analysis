# Dataset Columns Verification

## ✅ Frontend Matches Dataset Perfectly

### Dataset Columns (from train.csv):
```
customer_id              ❌ Not used (ID field)
name                     ❌ Not used (Name field)
age                      ✅ Input field
gender                   ✅ Input field
owns_car                 ✅ Input field
owns_house               ✅ Input field
no_of_children           ✅ Input field
net_yearly_income        ✅ Input field
no_of_days_employed      ✅ Input field
occupation_type          ✅ Input field
total_family_members     ✅ Input field
migrant_worker           ✅ Input field
yearly_debt_payments     ✅ Input field
credit_limit             ✅ Input field
credit_limit_used(%)     ✅ Input field
credit_score             ✅ Input field
prev_defaults            ✅ Input field
default_in_last_6months  ✅ Input field
credit_card_default      ❌ Not used (TARGET variable)
```

## Frontend Input Fields (16 total):

### Personal Details (6 fields):
1. `age` - Number input (18-100)
2. `gender` - Dropdown (M/F)
3. `owns_car` - Dropdown (Y/N)
4. `owns_house` - Dropdown (Y/N)
5. `no_of_children` - Number input (0-20)
6. `total_family_members` - Number input (1-20)

### Employment Details (4 fields):
7. `occupation_type` - Dropdown (Core staff, Laborers, Managers, Sales staff, Unknown)
8. `net_yearly_income` - Number input ($)
9. `no_of_days_employed` - Number input (days)
10. `migrant_worker` - Dropdown (0/1)

### Financial Details (6 fields):
11. `yearly_debt_payments` - Number input ($)
12. `credit_limit` - Number input ($)
13. `credit_limit_used(%)` - Number input (0-100%)
14. `credit_score` - Number input (300-850)
15. `prev_defaults` - Number input (0-10)
16. `default_in_last_6months` - Dropdown (0/1)

## Correctly Excluded:
- ❌ `customer_id` - Not needed for prediction
- ❌ `name` - Not needed for prediction
- ❌ `credit_card_default` - This is what we're PREDICTING

## Status: ✅ READY TO USE

All column names match exactly. No changes needed.

