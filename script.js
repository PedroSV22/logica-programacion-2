let temperaturaCelsius;
let datoValido = false;

while (!datoValido) {
    let ingreso = prompt("Ingrese la temperatura en grados Celsius");

    temperaturaCelsius = Number(ingreso);

    if (!Number.isNaN(temperaturaCelsius)) {
        datoValido = true;
    } else {
        alert("¡ERROR! Por favor, ingrese un número.");
    }
}

let temperaturaFahrenheit = (temperaturaCelsius * 9 / 5) + 32;
let temperaturaKelvin = temperaturaCelsius + 273.15;

console.log("Grados Kelvin:", temperaturaKelvin);
console.log("Grados Fahrenheit:", temperaturaFahrenheit);

document.getElementById("resultados").innerHTML =
"Grados Kelvin: " + temperaturaKelvin + "<br>" +
"Grados Fahrenheit: " + temperaturaFahrenheit;
