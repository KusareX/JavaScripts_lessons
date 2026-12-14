let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorID, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorID).textContent = message;
    return false; 
}

function showSuccess(input, errorID) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorID).textContent = '';
    return true; 
}

// showError(username, '#username-error', 'text');

function validateUsername() {
    if (username.value.trim().length < 2) {
        return showError(username, '#username-error', 'Your name must be 2 or more characters');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    if (email.value.trim() === '' || !email.checkValidity()) {
        return showError(email, '#email-error', 'Enter the correct email');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Your password must be 8 or more characters');
    }
    return showSuccess(password, '#password-error');
}

function validateConfirmPassword() {
    if (confirmPassword.value === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Passwords do not match');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Agreeing to the policy terms is mandatory');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmOK && termsOK) {
        result.textContent = `Welcome, ${username.value.trim()}! The form is successfully completed`;
    }
    else {
        form.querySelector('.invalid').focus()
    }
})

username.addEventListener('input', function (event) {
    result.textContent = '';
    validateUsername();
})

email.addEventListener('input', function (event) {
    result.textContent = '';
    validateEmail();
})

password.addEventListener('input', function (event) {
    result.textContent = '';
    validatePassword();
    if (confirmPassword.value !== '' || confirmPassword.classList.contains('invalid')) {
        validateConfirmPassword();
    }
})

confirmPassword.addEventListener('input', function (event) {
    result.textContent = '';
    validateConfirmPassword();
})

terms.addEventListener('change', function (event) {
    result.textContent = '';
    validateTerms();
})

let toggle = document.querySelector('#toggle-password');

toggle.addEventListener('click', function() {
    if (password.type === 'password') {
        password.type = 'text';
    }
    else {
        password.type = 'password';
    }
})

let strengthBar = document.querySelector('#strength-bar');
let strengthText = document.querySelector('#strength-text');

function updateStrength() {
    let value = password.value;
    let hasDigit = false;
    for (let char of value) {
        if ('0123456789'.includes(char)) {
            hasDigit = true;
        }
    }
    if (value.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Password reliability';
    }
    else if (value.length < 8) {
        strengthBar.style.width = '33%';
        strengthText.textContent = 'Weak';
        strengthBar.style.backgroundColor = '#fb7185';
    }
    else if (value.length < 12 || !hasDigit) {
        strengthBar.style.width = '66%';
        strengthText.textContent = 'Moderate';
        strengthBar.style.backgroundColor = '#d78a2d';
    }
    else {
        strengthBar.style.width = '100%';
        strengthText.textContent = 'Strong';
        strengthBar.style.backgroundColor = '#95c07d';
    }
}

password.addEventListener('input', updateStrength);