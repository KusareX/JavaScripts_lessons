let chessForm = document.querySelector('#chess-form');
let playerInput = document.querySelector('#player-name');
let mailInput = document.querySelector('#player-mail');
let openingInput = document.querySelector('#fav-opening');
let codeInput = document.querySelector('#app-code');
let agreeBox = document.querySelector('#agree-box');
let statusMsg = document.querySelector('#status-msg');

const expectedCode = 'BC10';

function setBad(_, errorID, text) {
    _.classList.remove('true');
    _.classList.add('false');
    document.querySelector(errorID).textContent = text;
    return false;
}

function setGood(_, errorID) {
    _.classList.remove('false');
    _.classList.add('true');
    document.querySelector(errorID).textContent = '';
    return true;
}

function checkName() {
    if (playerInput.value.trim().length < 3) {
        return setBad(playerInput, '#name-error', "The name should be 3 or more characters long");
    }
    return setGood(playerInput, '#name-error');
}

function checkMail() {
    if (mailInput.value.trim() === '' || !mailInput.checkValidity()) {
        return setBad(mailInput, '#mail-error', 'Enter the correct email');
    }
    return setGood(mailInput, '#mail-error');
}

function checkOpening() {
    if (openingInput.value.trim().length < 3) {
        return setBad(openingInput, '#opening-error', 'The opening should be 3 or more charactters long');
    }
    return setGood(openingInput, '#opening-error');
}

function checkCode() {
    if (codeInput.value.trim() !== expectedCode) {
        return setBad(codeInput, '#code-error', `Write down the code`);
    }
    return setGood(codeInput, '#code-error');
}

function checkAgree() {
    if (!agreeBox.checked) {
        return setBad(agreeBox, '#agree-error', 'You have to agree with club\'s policy to continue');
    }
    return setGood(agreeBox, '#agree-error');
}

chessForm.addEventListener('submit', function (event) {
    event.preventDefault();
    statusMsg.textContent = '';

    let isNameOk = checkName();
    let isMailOk = checkMail();
    let isOpeningOk = checkOpening();
    let isCodeOk = checkCode();
    let isAgreeOk = checkAgree();

    if (isNameOk && isMailOk && isOpeningOk && isCodeOk && isAgreeOk) {
        statusMsg.textContent = `Welcome, ${playerInput.value.trim()}. Your direction: ${openingInput.value.trim()}.`;
    } 
    else {
        chessForm.querySelector('.false').focus();
    }
});