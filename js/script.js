let display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") {
        display.value = "0";
    }
}

function calculate() {
    try {
        let expression = display.value;

        // 🔥 FIX percentage issue
        // Convert 50% → 50/100
        expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}

/* Keyboard support */
document.addEventListener("keydown", function (event) {
    const keys = "0123456789+-*/.%";

    if (keys.includes(event.key)) {
        appendValue(event.key);
    }

    if (event.key === "Enter") {
        calculate();
    }

    if (event.key === "Backspace") {
        deleteLast();
    }

    if (event.key === "Escape") {
        clearDisplay();
    }
});
