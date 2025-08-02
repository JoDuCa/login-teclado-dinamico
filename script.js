
const keyboard = document.getElementById("keyboard");
const passwordField = document.getElementById("password");
const mensaje = document.getElementById("mensaje");

function generarTeclado() {
    const numeros = Array.from({length: 10}, (_, i) => i.toString());
    numeros.sort(() => Math.random() - 0.5); // Mezclar

    keyboard.innerHTML = "";

    numeros.forEach(num => {
        const key = document.createElement("div");
        key.classList.add("key");
        key.textContent = num;
        key.onclick = () => passwordField.value += num;
        keyboard.appendChild(key);
    });
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        mensaje.textContent = "¡Login exitoso!";
        mensaje.style.color = "green";
    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos.";
        mensaje.style.color = "red";
    }
});

generarTeclado();
