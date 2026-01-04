// Feedback Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    setupFeedbackForm();
    setupFAQ();
});

// Setup feedback form with validation
function setupFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const messageInput = document.getElementById('userMessage');
    const successMessage = document.getElementById('successMessage');
    
    // Real-time validation
    nameInput.addEventListener('blur', function() {
        validateName(this.value.trim());
    });
    
    emailInput.addEventListener('blur', function() {
        validateEmailField(this.value.trim());
    });
    
    messageInput.addEventListener('blur', function() {
        validateMessage(this.value.trim());
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        
        // Validate all fields
        const nameValid = validateName(name);
        const emailValid = validateEmailField(email);
        const messageValid = validateMessage(message);
        
        if (!nameValid || !emailValid || !messageValid) {
            return;
        }
        
        // Save feedback to localStorage
        const feedbackData = {
            id: generateUniqueId(),
            name: name,
            email: email,
            message: message,
            date: new Date()
        };
        
        let allFeedback = getFromLocalStorage('user_feedback') || [];
        allFeedback.push(feedbackData);
        saveToLocalStorage('user_feedback', allFeedback);
        
        // Hide form and show success message
        form.classList.add('hidden');
        successMessage.classList.add('show');
        
        // Reset form
        form.reset();
        clearErrors();
        
        // Reset after 5 seconds
        setTimeout(() => {
            form.classList.remove('hidden');
            successMessage.classList.remove('show');
        }, 5000);
    });
}

// Validate name
function validateName(name) {
    const nameError = document.getElementById('nameError');
    
    if (name.length === 0) {
        nameError.textContent = 'Name is required';
        return false;
    }
    
    if (name.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        return false;
    }
    
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        nameError.textContent = 'Name can only contain letters and spaces';
        return false;
    }
    
    nameError.textContent = '';
    return true;
}

// Validate email field
function validateEmailField(email) {
    const emailError = document.getElementById('emailError');
    
    if (email.length === 0) {
        emailError.textContent = 'Email is required';
        return false;
    }
    
    if (!validateEmail(email)) {
        emailError.textContent = 'Please enter a valid email address';
        return false;
    }
    
    emailError.textContent = '';
    return true;
}

// Validate message
function validateMessage(message) {
    const messageError = document.getElementById('messageError');
    
    if (message.length === 0) {
        messageError.textContent = 'Message is required';
        return false;
    }
    
    if (message.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        return false;
    }
    
    if (message.length > 1000) {
        messageError.textContent = 'Message must be less than 1000 characters';
        return false;
    }
    
    messageError.textContent = '';
    return true;
}

// Clear all error messages
function clearErrors() {
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';
}

// Setup FAQ accordion
function setupFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Close all other FAQs
            faqQuestions.forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    q.nextElementSibling.style.maxHeight = '0';
                }
            });
            
            // Toggle current FAQ
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                answer.style.maxHeight = '0';
            } else {
                this.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    
    // Check if there's a hash in URL for FAQ
    if (window.location.hash === '#faq') {
        scrollToElement('faq');
    }
}