const numberDisplay = document.getElementById("number");
const generateBtn = document.getElementById("generate");
const resetBtn = document.getElementById("reset");

// Generate random number (1–100)
generateBtn.addEventListener("click", () => {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    numberDisplay.textContent = randomNumber;

    // Optional color effect
    numberDisplay.style.color = "#00ffcc";
});

// Reset to 0
resetBtn.addEventListener("click", () => {
    numberDisplay.textContent = 0;
    numberDisplay.style.color = "white";
});