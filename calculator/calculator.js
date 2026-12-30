let display = document.getElementById("display");
let el="";
el.textContent="I am Moeez";
let firstNumber = "";
let operator = "";
let waitingForSecondNumber = false;

function appendNumber(num) {
    if (waitingForSecondNumber) {
        display.value = num;
        waitingForSecondNumber = false;
    } else {
        display.value += num;
    }
}

document.getElementById("zero").addEventListener("click", function(){  appendNumber("0")});
document.getElementById("one").addEventListener("click", function(){   appendNumber("1")});
document.getElementById("two").addEventListener("click", function(){   appendNumber("2")});
document.getElementById("three").addEventListener("click", function(){ appendNumber("3")});
document.getElementById("four").addEventListener("click", function(){  appendNumber("4")});
document.getElementById("five").addEventListener("click", function(){  appendNumber("5")});
document.getElementById("six").addEventListener("click", function(){   appendNumber("6")});
document.getElementById("seven").addEventListener("click", function(){ appendNumber("7")});
document.getElementById("eight").addEventListener("click", function(){ appendNumber("8")});
document.getElementById("nine").addEventListener("click", function(){  appendNumber("9")});

document.getElementById("decimal").addEventListener("click", function(){
    if (!display.value.includes(".")) {
        display.value += ".";
    }
});

function setOperator(op) {
    firstNumber = display.value;
    operator = op;
    waitingForSecondNumber = true;
}

document.getElementById("plus").addEventListener("click", function(){ setOperator("+")});
document.getElementById("minus").addEventListener("click", function(){ setOperator("-")});
document.getElementById("multiply").addEventListener("click", function(){ setOperator("*")});
document.getElementById("divide").addEventListener("click", function(){ setOperator("/")});

document.getElementById("equal").addEventListener("click", function() {
    let secondNumber = display.value;
    let result = 0;

    switch (operator) {
        case "+":
            result = Number(firstNumber) + Number(secondNumber);
            break;
        case "-":
            result = Number(firstNumber) - Number(secondNumber);
            break;
        case "*":
            result = Number(firstNumber) * Number(secondNumber);
            break;
        case "/":
            result = Number(firstNumber) / Number(secondNumber);
            break;
    }

    display.value = result;
    operator = "";
});

document.getElementById("clear").addEventListener("click", function() {
    display.value = "";
    firstNumber = "";
    operator = "";
});

document.getElementById("backspace").addEventListener("click", function() {
    display.value = display.value.slice(0, -1);
});

document.getElementById("percent").addEventListener("click", function() {
    display.value = Number(display.value) / 100;
});

document.getElementById("square").addEventListener("click", function() {
    display.value = Number(display.value) ** 2;
});

document.getElementById("sqrt").addEventListener("click", function() {
    display.value = Math.sqrt(Number(display.value));
});
