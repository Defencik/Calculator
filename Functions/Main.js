const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let cur = "";
let operator = "";
let prev = "";

function updateDisplay(value) {
  display.textContent = value || "0";
  if (display.textContent.length > 20) {
    // никаких большИх строк
    display.textContent = display.textContent.slice(0, -1);
    cur = cur.slice(0, -1);
  }
}

buttons.addEventListener("click", function (e) {
  const btn = e.target;
  if (btn.tagName !== "BUTTON") return; // если что то не так

  if (btn.dataset.value) {
    if (btn.dataset.value == "." && cur.length < 1) {
      // если первым знаком выбрана точка
      cur = "0";
    }
    cur += btn.dataset.value;
    updateDisplay(cur);
  } else if (btn.dataset.action) {
    if (btn.dataset.action === "change") {
      if (cur) {
        if (cur.startsWith("-")) {
          cur = cur.slice(1);
        } else {
          cur = "-" + cur;
        }
        updateDisplay(cur);
      }
      return;
    }
    if (btn.dataset.action === "clear") {
      cur = "";
      prev = "";
      operator = "";
      updateDisplay("0");
    } else if (btn.dataset.action === "equal") {
      if (operator && prev !== "" && cur !== "") {
        let a = parseFloat(prev);
        let b = parseFloat(cur);
        let result = 0;
        switch (operator) {
          case "+":
            result = a + b;
            break;
          case "-":
            result = a - b;
            break;
          case "*":
            result = a * b;
            break;
          case "/":
            result = b !== 0 ? a / b : "Ошибка";
            break;
          case "%":
            result = a * (b / 100);
            break;
        }
        updateDisplay(result);
        cur = result; // сохраняем
        prev = "";
        operator = "";
      }
    } else {
      if (cur !== "") {
        prev = cur;
        cur = "";
        switch (btn.dataset.action) {
          case "add":
            operator = "+";
            break;
          case "subtract":
            operator = "-";
            break;
          case "multiply":
            operator = "*";
            break;
          case "divide":
            operator = "/";
            break;
          case "percent":
            operator = "%";
        }
      }
    }
  }
});

// фон
const calculator = document.getElementById("calculator");
document.getElementById("theme").addEventListener("click", function () {
  const body = document.body;
  if (body.style.background === "grey") {
    body.style.background = "white";
    calculator.style.background = "white";
  } else {
    body.style.background = "grey";
    calculator.style.background = "grey";
  }
});

// управление через клавиатуру
document.addEventListener("keydown", function (e) {
  // цифры и точка
  if (/^[0-9]$/.test(e.key) || e.key === ".") {
    cur += e.key;
    updateDisplay(cur);
  }
});
