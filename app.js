let button = document.getElementById("btn");
let codeText = document.getElementById("code");
let box = document.getElementById("box");
let history = document.getElementById("history");

let recentColors = [];

button.addEventListener("click", function () {
    // 1) pick a new random color
    let color = getRandomColor();

    // 2) show the code
    codeText.innerText = color;

    // 3) paint the box
    box.style.backgroundColor = color;
    box.style.color = getTextColor(color);

    // 4) save it in history
    addToHistory(color);
});

function getRandomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function getTextColor(rgb) {
    let numbers = rgb.match(/\d+/g).map(Number);
    let brightness =
        (0.299 * numbers[0] + 0.587 * numbers[1] + 0.114 * numbers[2]) / 255;

    if (brightness > 0.6) {
        return "black";
    }
    return "white";
}

function addToHistory(color) {
    recentColors.unshift(color);

    if (recentColors.length > 5) {
        recentColors.pop();
    }

    history.innerHTML = "";
    recentColors.forEach(function (c) {
        let chip = document.createElement("div");
        chip.className = "chip";
        chip.style.backgroundColor = c;
        chip.style.color = getTextColor(c);
        chip.innerText = c;
        history.appendChild(chip);
    });
}
