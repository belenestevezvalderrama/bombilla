const bombilla = document.getElementById("bombilla");
const btnToggle = document.getElementById("btn-toggle");
const btnReset = document.getElementById("btn-reset");


const SRC_OFF = "/img/bombilla-off.png";
const SRC_ON = "/img/bombilla-on.png";


let encendida = false;


btnToggle.addEventListener("click", () => {
encendida = !encendida;


if (encendida) {
bombilla.src = SRC_ON;
bombilla.alt = "Bombilla encendida";
bombilla.classList.add("encendida");
btnToggle.textContent = "Apagar";
} else {
bombilla.src = SRC_OFF;
bombilla.alt = "Bombilla apagada";
bombilla.classList.remove("encendida");
btnToggle.textContent = "Encender";
}
});


btnReset.addEventListener("click", () => {
encendida = false;
bombilla.src = SRC_OFF;
bombilla.alt = "Bombilla apagada";
bombilla.classList.remove("encendida");
btnToggle.textContent = "Encender";
});