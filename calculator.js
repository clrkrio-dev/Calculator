let isOn = false;
let rawExpression = "";

const display = document.getElementById("display");
const calculator = document.querySelector(".calculator");
const statusText = document.getElementById("status-text");

function formatExpression(expression) {
  return expression
    .replace(/\//g, "÷")
    .replace(/\*/g, "×")
    .replace(/-/g, "−")
    .replace(/\+/g, "+");
}

function updateDisplay() {
  display.value = rawExpression ? formatExpression(rawExpression) : "";
  display.scrollLeft = display.scrollWidth;
}

function setPowerState(nextState) {
  isOn = nextState;
  calculator.classList.toggle("is-on", isOn);
  statusText.textContent = isOn ? "ON" : "OFF";
}

function turnOn() {
  setPowerState(true);
  rawExpression = "0";
  updateDisplay();
}

function turnOff() {
  setPowerState(false);
  rawExpression = "";
  updateDisplay();
}

function append(value) {
  if (!isOn) return;

  const operators = ["+", "-", "*", "/", "%"];
  const lastChar = rawExpression.slice(-1);

  if (rawExpression === "0" && /\d/.test(value)) {
    rawExpression = value;
    updateDisplay();
    return;
  }

  if (rawExpression === "0" && value === ".") {
    rawExpression = "0.";
    updateDisplay();
    return;
  }

  if (operators.includes(value) && operators.includes(lastChar)) {
    rawExpression = rawExpression.slice(0, -1) + value;
    updateDisplay();
    return;
  }

  if (value === ".") {
    const currentNumber = rawExpression.split(/[+\-*/%]/).pop();
    if (currentNumber.includes(".")) return;
    if (operators.includes(lastChar) || rawExpression === "") {
      rawExpression += "0";
    }
  }

  rawExpression += value;
  updateDisplay();
}

function calculate() {
  if (!isOn || !rawExpression) return;

  try {
    const sanitized = rawExpression.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
    if (!/^[0-9+\-*/%.() ]+$/.test(sanitized)) {
      display.value = "Error";
      rawExpression = "";
      return;
    }

    const result = Function('"use strict"; return (' + sanitized + ")")();
    if (!Number.isFinite(result)) {
      display.value = "Error";
      rawExpression = "";
      return;
    }

    const normalized = Number.parseFloat(Number(result).toPrecision(12)).toString();
    rawExpression = normalized;
    updateDisplay();
  } catch {
    display.value = "Error";
    rawExpression = "";
  }
}

setPowerState(false);
updateDisplay();
