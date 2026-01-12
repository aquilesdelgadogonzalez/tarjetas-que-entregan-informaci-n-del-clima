let diaIngresado = document.getElementById("dia-ingresado")
let temperatura = document.getElementById("temperatura")
let condicionClima = document.getElementById("condicion-clima")


let dia = prompt('Ingresa el dia de la semana a consultar')
let temperat = +prompt('Ingresa la Temperatura Actual en grados celcuis, ')
let clima = prompt('Ingresa el estado  del clima "lluvia, Nublado, Parcialmente Soleado o  Soleado"').toLowerCase()
let icono = "";


if(temperat < 30 && clima === "lluvia"){
    clima = "lluvioso"
    icono = '<i class="fa-solid fa-cloud-showers-heavy"></i>'
} else if (temperat < 10 || clima === "nublado"){
    clima = "nublado"
    icono = '<i class="fa-solid fa-cloud"></i>'
} else if (temperat <= 23 || clima === "parcialmente soleado"){
    clima = "Parcialmente Soleado"
    icono = '<i class="fa-solid fa-cloud-sun"></i>'
} else if (temperat >23 || clima === "soleado"){
    clima = "soleado"
    icono = '<i class="fa-solid fa-sun"></i>'
} else {
    clima = "Error"
    icono = '<i class="fa-solid fa-circle-exclamation"></i>'
}



diaIngresado.innerHTML = dia;
temperatura.innerHTML = (`${temperat} °C - ${((temperat*9/5)+32).toFixed(1)} °F`);
condicionClima.innerHTML = (`${clima}  ${icono}`);
