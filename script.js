function generatePassword() {
    const length = document.getElementById("length").value;

    let chars = "";
    if (document.getElementById("uppercase").checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (document.getElementById("lowercase").checked) chars += "abcdefghijklmnopqrstuvwxyz";
    if (document.getElementById("numbers").checked) chars += "0123456789";
    if (document.getElementById("symbols").checked) chars += "!@#$%^&*";

    let password = "";

    for (let i = 0; i < length; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById("generatedPassword").value = password;
}

function togglePassword() {
    const input = document.getElementById("generatedPassword");

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

function copyPassword() {
    const input = document.getElementById("generatedPassword");

    if (!input.value) {
        alert("Generate password first!");
        return;
    }

    navigator.clipboard.writeText(input.value);
    alert("Copied!");
}

/* DEMO FUNCTIONS (NO DATABASE) */

function savePassword() {
    alert("Demo version: Database works only in local PHP project.");
}

function clearHistory() {
    alert("Demo version: History works only in backend.");
}

function exportHistory() {
    alert("Demo version: Export works only in backend.");
}

function searchHistory() {
    // empty (demo)
}