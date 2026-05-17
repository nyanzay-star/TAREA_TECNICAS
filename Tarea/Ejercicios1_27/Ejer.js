//1
const prompt = require('prompt-sync')();

let nombre = prompt("Ingrese su nombre: ");

console.log("Buenas tardes" + nombre);
//2

let nu1 = Number(prompt("Ingrese el primer número: "));
let nu2 = Number(prompt("Ingrese el segundo número: "));

console.log("La suma es: " + (nu1 + nu2));

//3
let numer = Number(prompt("Ingrese un número: "));

console.log("Doble: " + (numer * 2));
console.log("Triple: " + (numer * 3));

//4
let base = Number(prompt("Ingrese la base: "));
let altura = Number(prompt("Ingrese la altura: "));

let area = base * altura;

console.log("El área es: " + area);

//5
let celsius = Number(prompt("Ingrese grados Celsius: "));

let fahrenheit = (celsius * 9/5) + 32;

console.log("Grados Fahrenheit: " + fahrenheit);

//6
let edad = Number(prompt("Ingrese su edad: "));

if (edad >= 18) {
    console.log("Es mayor de edad");
} else {
    console.log("Es menor de edad");
}

//7
let num1 = Number(prompt("Ingrese el primer número: "));
let num2 = Number(prompt("Ingrese el segundo número: "));

if (num1 > num2) {
    console.log(num1 + " es mayor");
} else if (num2 > num1) {
    console.log(num2 + " es mayor");
} else {
    console.log("Son iguales");
}

//8
let nota1 = Number(prompt("Ingrese nota 1: "));
let nota2 = Number(prompt("Ingrese nota 2: "));
let nota3 = Number(prompt("Ingrese nota 3: "));

let promedio = (nota1 + nota2 + nota3) / 3;

console.log("Promedio: " + promedio);

//9
let nume = Number(prompt("Ingrese un número: "));

if (nume % 2 === 0) {
    console.log("Es par");
} else {
    console.log("Es impar");
}

//10
let nu = Number(prompt("Ingrese un número: "));

if (nu > 0) {
    console.log("Positivo");
} else if (nu < 0) {
    console.log("Negativo");
} else {
    console.log("Es cero");
}

//11
let compra = Number(prompt("Ingrese el monto de compra: "));
let descuento = 0;

if (compra > 100 && compra < 150) {
    descuento = compra * 0.10;
} else if (compra > 150) {
    descuento = compra * 0.15;
}

let total = compra - descuento;

console.log("Descuento: $" + descuento);
console.log("Total a pagar: $" + total);

//12
let dad = Number(prompt("Ingrese su edad: "));

if (dad < 0 || isNaN(dad)) {
    console.log("Edad inválida");
} else if (dad <= 12) {
    console.log("Niño");
} else if (dad <= 17) {
    console.log("Joven");
} else {
    console.log("Adulto");
}


//13
let us3 = "noemy";
let clave = "12345";

let usuario= prompt("Ingrese usuario: ");
let clave1 = prompt("Ingrese contraseña: ");

if ( usuario  === us3 && clave === clave1) {
    console.log("Acceso correcto");
} else {
    console.log("Acceso invalido");
}


//14
console.log("Saludar");
console.log("Mostrar fecha");
console.log("Salir");

let opcion = Number(prompt("Seleccione una opción: "));

switch(opcion) {
    case 1:
        console.log("Hola usuario");
        break;
    case 2:
        console.log(new Date());
        break;
    case 3:
        console.log("Saliendo...");
        break;
    default:
        console.log("Opción inválida");
}


//15
let ano= Number(prompt("Ingrese un año: "));

if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
    console.log("Es bisiesto");
} else {
    console.log("No es bisiesto");
}


//16
let a = Number(prompt("Ingrese número 1: "));
let b = Number(prompt("Ingrese número 2: "));
let c = Number(prompt("Ingrese número 3: "));

let mayor = Math.max(a, b, c);

console.log("El mayor es: " + mayor);


//17
let nota = Number(prompt("Ingrese nota (0-10): "));

if (nota < 0 || nota > 10 || isNaN(nota)) {
    console.log("Nota inválida");
} else if (nota >= 9) {
    console.log("A - Excelente");
} else if (nota >= 7) {
    console.log("B - Bueno");
} else if (nota >= 5) {
    console.log("C - Regular");
} else {
    console.log("D - Reprobado");
}


//18
let ed = Number(prompt("Ingrese su edad: "));

let mensaje = (ed >= 18) ? "Acceso permitido" : "Acceso denegado";

console.log(mensaje);


//19
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


//20
let suma = 0;
let n;

while (true) {
    n = Number(prompt("Ingrese un número (0 para salir): "));
    
    if (n === 0) {
        break;
    }

    suma += n;
}

console.log("Suma total: " + suma);


//21
let tabla = Number(prompt("Ingrese un número: "));

for (let i = 1; i <= 10; i++) {
    console.log(tabla + " x " + i + " = " + (tabla * i));
}


//22
let longitud = Number(prompt("Ingrese cantidad de números: "));
let positivos = 0;

for (let i = 0; i < longitud; i++) {
    let numero = Number(prompt("Ingrese número: "));

    if (numero > 0) {
        positivos++;
    }
}

console.log("Cantidad de positivos: " + positivos);


//23
let secreto = 7;
let intentos = 3;

while (intentos > 0) {
    let numero = Number(prompt("Adivine el número: "));

    if (numero === secreto) {
        console.log("Correcto");
        break;
    } else if (numero > secreto) {
        console.log("Muy alto");
    } else {
        console.log("Muy bajo");
    }

    intentos--;
}

if (intentos === 0) {
    console.log("Perdiste");
}


//24
function calcularPromedio(a, b, c) {
    return (a + b + c) / 3;
}

console.log(calcularPromedio(8, 9, 10));


//25
function esPrimo(numero) {

    if (numero <= 1) {
        return false;
    }

    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(esPrimo(7));

//26
function factorial(numero) {

    if (numero === 0) {
        return 1;
    }

    return numero * factorial(numero - 1);
}

console.log(factorial(5));


//27
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    return a / b;
}

console.log("1. Sumar");
console.log("2. Restar");
console.log("3. Multiplicar");
console.log("4. Dividir");

let opcion2 = Number(prompt("Seleccione una opción: "));

let n1 = Number(prompt("Ingrese número 1: "));
let n2 = Number(prompt("Ingrese número 2: "));

switch(opcion2) {

    case 1:
        console.log("Resultado: " + sumar(n1, n2));
        break;

    case 2:
        console.log("Resultado: " + restar(n1, n2));
        break;

    case 3:
        console.log("Resultado: " + multiplicar(n1, n2));
        break;

    case 4:
        if (n2 === 0) {
            console.log("No se puede dividir para cero");
        } else {
            console.log("Resultado: " + dividir(n1, n2));
        }
        break;

    default:
        console.log("Opción inválida");
}
