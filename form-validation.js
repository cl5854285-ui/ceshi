document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const successMessage = document.getElementById('formSuccess');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    function validateName() {
        const nameValue = nameInput.value.trim();
        
        if (nameValue === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        } else if (nameValue.length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters long');
            return false;
        } else {
            showSuccess(nameInput, nameError);
            return true;
        }
    }

    function validateEmail() {
        const emailValue = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailValue === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        } else if (!emailPattern.test(emailValue)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        } else {
            showSuccess(emailInput, emailError);
            return true;
        }
    }

    function validateMessage() {
        const messageValue = messageInput.value.trim();
        
        if (messageValue === '') {
            showError(messageInput, messageError, 'Message is required');
            return false;
        } else if (messageValue.length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters long');
            return false;
        } else {
            showSuccess(messageInput, messageError);
            return true;
        }
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.textContent = message;
        input.setAttribute('aria-invalid', 'true');
    }

    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
        input.setAttribute('aria-invalid', 'false');
    }

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);

    nameInput.addEventListener('input', function() {
        if (nameInput.classList.contains('error')) {
            validateName();
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) {
            validateEmail();
        }
    });

    messageInput.addEventListener('input', function() {
        if (messageInput.classList.contains('error')) {
            validateMessage();
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            form.style.display = 'none';
            successMessage.hidden = false;
            successMessage.focus();

            console.log('Form submitted with values:', {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value
            });

            setTimeout(() => {
                form.reset();
                nameInput.classList.remove('success');
                emailInput.classList.remove('success');
                messageInput.classList.remove('success');
            }, 100);
        } else {
            const firstInvalidInput = form.querySelector('.error');
            if (firstInvalidInput) {
                firstInvalidInput.focus();
            }
        }
    });
});
