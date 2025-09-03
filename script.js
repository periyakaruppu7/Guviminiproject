// Create calculator dynamically using DOM
const container = document.getElementById("calculator-container");

// Display
const display = document.createElement("input");
display.type = "text";
display.className = "form-control mb-3 text-end";
display.id = "calc-display";
display.readOnly = true;
container.appendChild(display);

// Buttons layout
const buttons = [
  ["7", "8", "9", "/"],
  ["4", "5", "6", "*"],
  ["1", "2", "3", "-"],
  ["0", "%", "C", "+"],
  ["(", ")", ".", "="]
];

// Create buttons with DOM
buttons.forEach(rowVals => {
  const row = document.createElement("div");
  row.className = "d-flex justify-content-between mb-2";
  rowVals.forEach(val => {
    const btn = document.createElement("button");
    btn.textContent = val;
    btn.className = "btn btn-outline-primary flex-fill mx-1";
    btn.onclick = () => handleClick(val);
    row.appendChild(btn);
  });
  container.appendChild(row);
});

// Handle button clicks
function handleClick(value) {
  if (value === "C") {
    display.value = "";
  } else if (value === "=") {
    try {
      display.value = eval(display.value); // Infix handled by eval
    } catch {
      display.value = "Error";
    }
  } else {
    display.value += value;
  }
}

// Keyboard input handling
document.addEventListener("keydown", (e) => {
  if (!/[0-9\+\-\*\/\%\(\)\.]/.test(e.key) && e.key !== "Enter" && e.key !== "Backspace") {
    alert("Only numbers are allowed");
    e.preventDefault();
    return;
  }

  if (/[0-9\+\-\*\/\%\(\)\.]/.test(e.key)) {
    display.value += e.key;
  } else if (e.key === "Enter") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  } else if (e.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }
});
