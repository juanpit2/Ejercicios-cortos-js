// 1. Tipos de Variables (var, let, const)

// Ejercicio 1.1
var nombre = "Juan Pablo"; 
console.log(nombre);
nombre = "Eustaquio"; 
console.log(nombre);

// Ejercicio 1.2
const nombreConst = "Juan Pablo";
console.log(nombreConst);
// nombreConst = "NuevoNombreConst"; // Esto fallará porque no se puede reasignar una variable const

// Ejercicio 1.3
if (false) {
    let edad = 25; // La variable edad está dentro del bloque if
}
console.log(edad); // Esto fallará porque edad no está definida fuera del bloque if

// 2. Tipos de Datos (Primitivos y Complejos)

// Ejercicio 2.1
let str = "Hola"; 
let num = 42; 
let bool = true; 
let nulo = null; 
let indefinido; 

console.log(typeof str); // string
console.log(typeof num); // number
console.log(typeof bool); // boolean
console.log(typeof nulo); // object 
console.log(typeof indefinido); // undefined

// Ejercicio 2.2
let persona = {
    nombre: "Juan",
    edad: 30
}; // Objeto
let hobbies = ["Leer", "Correr", "Cocinar"]; // Array

console.log(typeof persona); // object
console.log(typeof hobbies); // object 

// 3. Conversión de Tipos (Implícita y Explícita)

// Ejercicio 3.1 (Implícita)
let numero1 = 10; // number
let numero2 = "5"; // string
console.log(numero1 + numero2); // "105" (concatenación de string)
console.log(numero1 * numero2); // 50 (conversión implícita a number)

// Ejercicio 3.2 (Explícita)
let str25 = String(25); // "25"
let num100 = Number("100"); // 100
let boolEmpty = Boolean(""); // false
let boolHola = Boolean("hola"); // true

console.log(str25); // "25"
console.log(num100); // 100
console.log(boolEmpty); // false
console.log(boolHola); // true

// 4. Operadores, Condicionales, Ciclos y Excepciones

// Ejercicio 4.1
console.log(10 === "10"); // false (estrictamente diferente)
console.log(10 == "10"); // true (igualdad no estricta)

// Ejercicio 4.2
let numero = 7; 
if (numero % 2 === 0) {
    console.log("Es par");
} else {
    console.log("Es impar");
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Ejercicio 4.4
try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Se ha capturado un error: " + error.message);
}

// 5. Funciones y Arrow Functions

// Ejercicio 5.1
function multiplicar(a, b) {
    return a * b;
}
console.log(multiplicar(5, 3)); // 15

// Ejercicio 5.2
const multiplicarArrow = (a, b) => a * b;
console.log(multiplicarArrow(5, 3)); // 15

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar()); 

// 6. Scope y Contextos

// Ejercicio 6.1
let variableGlobal = "Soy global"; // Variable global
function miFuncion() {
    let variableLocal = "Soy local"; // Variable local
    console.log(variableGlobal); // Funciona
    console.log(variableLocal); // Funciona
}
miFuncion();
console.log(variableGlobal); // Funciona
// console.log(variableLocal); // No funciona, está fuera de su alcance

// Ejercicio 6.2
let coche = {
    marca: "Toyota",
    mostrarMarca: function() {
        console.log(this.marca); // this se refiere al objeto coche
    }
};
coche.mostrarMarca(); // Toyota

// 7. Arrays

// Ejercicio 7.1 (Mutables)
let frutas = ["Manzana", "Banana"];
console.log(frutas);
frutas.push("Naranja");
console.log(frutas); // ["Manzana", "Banana", "Naranja"]
frutas.pop();
console.log(frutas); // ["Manzana", "Banana"]

// Ejercicio 7.2 (Inmutables)
let numeros = [1, 2, 3];
let numerosMultiplicados = numeros.map(num => num * 2);
console.log(numerosMultiplicados); // [2, 4, 6]
let numerosFiltrados = numeros.filter(num => num > 1);
console.log(numerosFiltrados); // [2, 3]

// Ejercicio 7.3 (Iteración)
frutas.forEach(fruta => console.log(fruta)); // Imprime cada fruta
let banana = frutas.find(fruta => fruta === "Banana");
console.log(banana); // "Banana"
let indiceManzana = frutas.findIndex(fruta => fruta === "Manzana");
console.log(indiceManzana); // 0

// 8. Objetos y Clases

// Ejercicio 8.1 (Métodos en Objetos)
let libro = {
    titulo: "1984",
    autor: "George Orwell",
    mostrarInfo: function() {
        console.log(`Título: ${this.titulo}, Autor: ${this.autor}`);
    }
};
libro.mostrarInfo(); // Título: 1984, Autor: George Orwell

// Ejercicio 8.2 (Clases)
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}
let miAnimal = new Animal("Leo");
console.log(miAnimal.saludar()); // Hola, soy Leo

// Ejercicio 8.3 (Herencia de Clases)
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }
}
let miPerro = new Perro("Rex", "Labrador");
console.log(miPerro.saludar()); // Hola, soy Rex
