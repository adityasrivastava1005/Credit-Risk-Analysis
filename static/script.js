// Credit Risk Analysis - Frontend JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('creditForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const resultCard = document.getElementById('resultCard');

    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disable button and show loader
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';

        // Collect form data
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            // Convert numeric fields
            if (['age', 'no_of_children', 'total_family_members', 
                 'net_yearly_income', 'no_of_days_employed', 
                 'yearly_debt_payments', 'credit_limit', 
                 'credit_score', 'prev_defaults', 
                 'migrant_worker', 'default_in_last_6months'].includes(key) ||
                 key === 'credit_limit_used(%)') {
                data[key] = parseFloat(value);
            } else {
                data[key] = value;
            }
        });

        try {
            // Make API call
            const response = await fetch('/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error('Prediction failed');
            }

            const result = await response.json();
            
            // Display results
            displayResults(result);
            
            // Scroll to results
            resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while analyzing credit risk. Please try again.');
        } finally {
            // Re-enable button
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });

    // Display results function
    function displayResults(result) {
        // Show result card
        resultCard.style.display = 'block';

        // Update risk level badge
        const riskBadge = document.getElementById('riskBadge');
        const riskLevelText = document.getElementById('riskLevelText');
        riskBadge.style.backgroundColor = result.risk_color;
        riskLevelText.textContent = result.risk_level;

        // Update risk meter
        const riskMeterFill = document.getElementById('riskMeterFill');
        const fillWidth = 100 - result.risk_score;
        riskMeterFill.style.width = fillWidth + '%';

        // Update probability values
        const defaultProb = document.getElementById('defaultProb');
        const noDefaultProb = document.getElementById('noDefaultProb');
        
        // Animate numbers
        animateValue(defaultProb, 0, result.probability_default, 1000);
        animateValue(noDefaultProb, 0, result.probability_no_default, 1000);

        // Update recommendation
        const recommendationText = document.getElementById('recommendationText');
        const recommendationBox = document.getElementById('recommendationBox');
        recommendationText.textContent = result.recommendation;

        // Change recommendation box color based on risk
        if (result.risk_score < 40) {
            recommendationBox.style.background = 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)';
            recommendationBox.style.borderLeft = '5px solid #10b981';
            recommendationBox.querySelector('h3').style.color = '#065f46';
            recommendationBox.querySelector('p').style.color = '#047857';
        } else if (result.risk_score < 60) {
            recommendationBox.style.background = 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)';
            recommendationBox.style.borderLeft = '5px solid #f59e0b';
            recommendationBox.querySelector('h3').style.color = '#92400e';
            recommendationBox.querySelector('p').style.color = '#78350f';
        } else {
            recommendationBox.style.background = 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)';
            recommendationBox.style.borderLeft = '5px solid #ef4444';
            recommendationBox.querySelector('h3').style.color = '#991b1b';
            recommendationBox.querySelector('p').style.color = '#7f1d1d';
        }
    }

    // Animate number values
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = progress * (end - start) + start;
            element.textContent = value.toFixed(2) + '%';
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Form reset handler
    form.addEventListener('reset', function() {
        resultCard.style.display = 'none';
        
        // Reset risk meter
        const riskMeterFill = document.getElementById('riskMeterFill');
        riskMeterFill.style.width = '100%';
    });

    // Input validation helpers
    const inputs = form.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Remove invalid class if value is valid
            if (this.validity.valid) {
                this.style.borderColor = '';
            } else {
                this.style.borderColor = '#ef4444';
            }
        });
    });

    // Auto-fill demo data (for testing - remove in production)
    window.fillDemoData = function() {
        document.getElementById('age').value = 35;
        document.getElementById('gender').value = 'M';
        document.getElementById('owns_car').value = 'Y';
        document.getElementById('owns_house').value = 'Y';
        document.getElementById('no_of_children').value = 1;
        document.getElementById('total_family_members').value = 3;
        document.getElementById('occupation_type').value = 'Core staff';
        document.getElementById('net_yearly_income').value = 200000;
        document.getElementById('no_of_days_employed').value = 2000;
        document.getElementById('migrant_worker').value = 0;
        document.getElementById('yearly_debt_payments').value = 35000;
        document.getElementById('credit_limit').value = 45000;
        document.getElementById('credit_limit_used').value = 35;
        document.getElementById('credit_score').value = 750;
        document.getElementById('prev_defaults').value = 0;
        document.getElementById('default_in_last_6months').value = 0;
    };

    // Add keyboard shortcut for demo data (Ctrl + D)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            window.fillDemoData();
            console.log('Demo data filled! Press Analyze to test.');
        }
    });

    console.log('Credit Risk Analysis System Ready!');
    console.log('Tip: Press Ctrl+D to fill demo data for testing');
});

