
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");

lengthInput.addEventListener("input", function() {
    lengthValue.textContent = lengthInput.value;
});

function generatePassword() {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let characters = "";

    if (document.getElementById("uppercase").checked) {
        characters += uppercase;
    }

    if (document.getElementById("lowercase").checked) {
        characters += lowercase;
    }

    if (document.getElementById("numbers").checked) {
        characters += numbers;
    }

    if (document.getElementById("symbols").checked) {
        characters += symbols;
    }

    if (characters === "") {
        message.textContent = "Please select at least one character type!";
        passwordInput.value = "";
        return;
    }

    let password = "";
    const length = Number(lengthInput.value);

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordInput.value = password;
    message.textContent = "Password generated successfully!";
}

async function copyPassword() {
    if (passwordInput.value === "") {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);
        message.textContent = "Password copied successfully!";
    } catch (error) {
        message.textContent = "Unable to copy password.";
    }
}

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);
