document.addEventListener('DOMContentLoaded', function() {
    // Option buttons functionality
    const optionBtns = document.querySelectorAll('.option-btn');
    const emailInput = document.getElementById('email');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultsContainer = document.getElementById('results');
    
    // Set up event listeners for option buttons
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            const value = this.getAttribute('data-value');
            
            // Remove selected class from all buttons with same target
            document.querySelectorAll(`.option-btn[data-target="${target}"]`).forEach(b => {
                b.classList.remove('selected');
            });
            
            // Add selected class to clicked button
            this.classList.add('selected');
            
            // Set the hidden input value
            document.getElementById(target).value = value;
            
            // Check if all required questions are answered
            checkFormCompletion();
        });
    });
    
    // Email input validation
    emailInput.addEventListener('input', function() {
        checkFormCompletion();
    });
    
    // Form completion check
    function checkFormCompletion() {
        const requiredInputs = ['q2', 'q4', 'q6', 'q8', 'q9'];
        const emailValid = emailInput.value.trim() !== '' && validateEmail(emailInput.value);
        
        let allAnswered = true;
        requiredInputs.forEach(id => {
            if (!document.getElementById(id).value) {
                allAnswered = false;
            }
        });
        
        calculateBtn.disabled = !(emailValid && allAnswered);
    }
    
    // Simple email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Calculate PSQI score
    calculateBtn.addEventListener('click', function() {
        // Get component scores
        const c1 = parseInt(document.getElementById('q2').value);
        const c2 = parseInt(document.getElementById('q4').value);
        const c3 = parseInt(document.getElementById('q6').value);
        const c4 = parseInt(document.getElementById('q8').value);
        const c5 = parseInt(document.getElementById('q9').value);
        
        // Calculate global score
        const globalScore = c1 + c2 + c3 + c4 + c5;
        
        // Set component scores in results
        document.getElementById('score-c1').textContent = c1;
        document.getElementById('score-c2').textContent = c2;
        document.getElementById('score-c3').textContent = c3;
        document.getElementById('score-c4').textContent = c4;
        document.getElementById('score-c5').textContent = c5;
        
        // Set global score
        document.getElementById('globalScore').textContent = globalScore;
        
        // Set interpretation
        const interpretationEl = document.getElementById('interpretation');
        if (globalScore <= 3) {
            interpretationEl.textContent = 'Good sleep quality';
            interpretationEl.className = 'interpretation good-sleep';
        } else {
            interpretationEl.textContent = 'Poor sleep quality';
            interpretationEl.className = 'interpretation poor-sleep';
        }
        
        // Update chart bars
        updateChartBar('c1', c1);
        updateChartBar('c2', c2);
        updateChartBar('c3', c3);
        updateChartBar('c4', c4);
        updateChartBar('c5', c5);
        
        // Set barrier responses
        const barrier1 = document.getElementById('barrier1').value || 'Not answered';
        const barrier2 = document.getElementById('barrier2').value || 'Not answered';
        document.getElementById('response-barrier1').textContent = barrier1;
        document.getElementById('response-barrier2').textContent = barrier2;
        
        // Show results
        resultsContainer.style.display = 'block';
        
        // Scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    
    // Update chart bar height and value
    function updateChartBar(component, value) {
        const bar = document.getElementById(`bar-${component}`);
        const valEl = document.getElementById(`val-${component}`);
        
        // Calculate height percentage (max score is 3)
        const heightPercent = (value / 3) * 100;
        bar.style.height = `${heightPercent}%`;
        valEl.textContent = value;
    }
    
    // Initialize form completion check
    checkFormCompletion();
});