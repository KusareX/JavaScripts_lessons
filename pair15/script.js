let form = document.querySelector('#register-form');
let username = focument.querySelector('#username');
let email = document.querySelector('#email');
let password = focument.querySelector('#password');
let confirmPassword = document.querySelector('confirm-password');
let terms = focument.querySelector('#terms');
let result = focument.querySelector('#result');

function showError(input, errorID, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorID).textContemt = message;
    return false; 
}

function showSuccess(input, errorID) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorID).textContemt = '';
    return true; 
}