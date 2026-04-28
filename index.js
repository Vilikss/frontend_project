const button = document.querySelector('.bornYear')
function checkYear() {
    const input = document.querySelector(".input1");
    const year = parseInt(input.value);
    const result = document.getElementById("result");
    if (isNaN(year)) {
        result.textContent = "Введи нормальний рік!";
        result.style.color = "red";
        return;
    }

    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        result.textContent = "Високосний рік!";
        result.style.color = "green";
    } else {
        result.textContent = "Не високосний рік";
        result.style.color = "black";
    }
}
button.addEventListener('click', checkYear);
const button2 = document.querySelector('.searchNumber')
function random() {
    const input2 = document.querySelector('.input2');
    const value = parseInt(input2.value);
    const result2 = document.querySelector('.resultNumber');
    const letRandom = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
    if (value == letRandom){
        result2.textContent = 'Вітаю, ви вгадали число!';
        result2.style.color = "green";
    } else{
        result2.textContent = "Спробуйте ще раз";
        result2.style.color = "black";
    }
}
const rockBtn = document.querySelector('.rock');
const scissorsBtn = document.querySelector('.scissors');
const paperBtn = document.querySelector('.paper');
const resultMessage = document.querySelector('.stoneGameResult');


let userScore = 0;
let computerScore = 0;


const choices = ['камінь', 'ножиці', 'папір'];
const emojis = {
    'камінь': '🪨',
    'ножиці': '✂️',
    'папір': '📄'
};

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function win(userChoice, computerChoice) {
    userScore++;
    resultMessage.className = "stoneGameResult win";
    resultMessage.innerHTML = `
        <div class="battle">${emojis[userChoice]} vs ${emojis[computerChoice]}</div>
        <div class="text">Ви виграли раунд!</div>
        <div class="score">Рахунок: <span>${userScore}</span> : <span>${computerScore}</span></div>
    `;
}
function lose(userChoice, computerChoice) {
    computerScore++;
    resultMessage.className = "stoneGameResult lose";
    resultMessage.innerHTML = `
        <div class="battle">${emojis[userChoice]} vs ${emojis[computerChoice]}</div>
        <div class="text">Комп'ютер виграв!</div>
        <div class="score">Рахунок: <span>${userScore}</span> : <span>${computerScore}</span></div>
    `;
}

function draw(choice) {
    resultMessage.className = "stoneGameResult draw";
    resultMessage.innerHTML = `
        <div class="battle">${emojis[choice]} vs ${emojis[choice]}</div>
        <div class="text">Нічия!</div>
        <div class="score">Рахунок: <span>${userScore}</span> : <span>${computerScore}</span></div>
    `;
}
// 5. Головна логіка гри
function game(userChoice) {
    const computerChoice = getComputerChoice();
    
    if (userChoice === computerChoice) {
        draw(userChoice);
        return;
    }
    
    
    if (
        (userChoice === 'камінь' && computerChoice === 'ножиці') || 
        (userChoice === 'ножиці' && computerChoice === 'папір') || 
        (userChoice === 'папір' && computerChoice === 'камінь')
    ) {
        win(userChoice, computerChoice);
    } else {
        lose(userChoice, computerChoice);
    }
}

rockBtn.addEventListener('click', () => game('камінь'));
scissorsBtn.addEventListener('click', () => game('ножиці'));
paperBtn.addEventListener('click', () => game('папір'));


const pcChoiceBtn = document.querySelector('.pcChoice');
pcChoiceBtn.addEventListener('click', () => {
    alert("Грайте, натискаючи на картинки Каменя, Ножиць або Паперу!");
});

const plusBtn = document.querySelector('.plusBTN');
const minusBtn = document.querySelector('.minusBTN');
const multiplicationBtn = document.querySelector('.multiplicationBTN');
const divisionBtn = document.querySelector('.divisionBTN');
const equalBtn = document.querySelector('.equalBTN');
const firstINPUT = document.querySelector('.firstNumberInput');
const secondINPUT = document.querySelector('.secondNumberInput');
const resultInput = document.querySelector('.numberResult');
let operation = null;
plusBtn.addEventListener('click', () => operation = '+');
minusBtn.addEventListener('click', () => operation = '-');
multiplicationBtn.addEventListener('click', () => operation = '*');
divisionBtn.addEventListener('click', () => operation = '/');
equalBtn.addEventListener('click', count);
function count() {
    const firstNumber = parseFloat(firstINPUT.value);
    const secondNumber = parseFloat(secondINPUT.value);
    if (isNaN(firstNumber) || isNaN(secondNumber)) {
        resultInput.value = "Введи числа!";
        return;
    }
    let result;
    switch (operation) {
        case '+':
            result = firstNumber + secondNumber;
            break;
        case '-':
            result = firstNumber - secondNumber;
            break;
        case '*':
            result = firstNumber * secondNumber;
            break;
        case '/':
            if (secondNumber === 0) {
                resultInput.value = "Ділення на 0!";
                return;
            }
            result = firstNumber / secondNumber;
            break;
        default:
            resultInput.value = "Обери дію!";
            return;
    }
    resultInput.value = result;
}
// 1. Використовуйте крапку для класу: .searchBtn
const countBtn = document.querySelector('.searchBtn'); 

countBtn.addEventListener("click", calculateTime);

function calculateTime() {
    // 2. Використовуйте querySelector('.timeInput'), бо це клас
    let seconds = parseInt(document.querySelector('.timeInput').value);
    
    // 3. Використовуйте .timeResult (клас вашого абзацу)
    const resultDisplay = document.querySelector('.timeResult');

    if (isNaN(seconds) || seconds < 0) {
        resultDisplay.textContent = 'Некоректне значення';
        return; 
    }

    let days = Math.floor(seconds / (24 * 3600));
    seconds %= 24 * 3600;
    let hours = Math.floor(seconds / 3600);
    seconds %= 3600;
    let minutes = Math.floor(seconds / 60);
    seconds %= 60;

    // Форматуємо числа, щоб було 05:09:01 замість 5:9:1
    const pad = (num) => String(num).padStart(2, '0');

    resultDisplay.textContent = `${days} дн. ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
const field = document.getElementById("field");
const ball = document.getElementById("ball");

field.addEventListener("click", function(e) {
  const fieldRect = field.getBoundingClientRect();

  let x = e.clientX - fieldRect.left;
  let y = e.clientY - fieldRect.top;

  const ballSize = ball.offsetWidth;

  x = Math.max(0, Math.min(x - ballSize / 2, field.clientWidth - ballSize));
  y = Math.max(0, Math.min(y - ballSize / 2, field.clientHeight - ballSize));

  ball.style.left = x + "px";
  ball.style.top = y + "px";
});
const btn = document.getElementById("checkBtn");

btn.addEventListener("click", function(e) {
    e.preventDefault();
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const n3 = parseFloat(document.getElementById("num3").value);

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    document.getElementById("result").textContent = "Введіть всі числа!";
    return;
  }

  const max = Math.max(n1, n2, n3);

  document.getElementById("result").textContent =
    "Найбільше число: " + max;
});