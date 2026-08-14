
// EJERCICIO 1: CREAR UN SET

const numeros = new Set([
    1, 2, 3, 4, 5,
    6, 7, 8, 9, 10
]);

console.log("Ejercicio 1:");
console.log(numeros);
console.log("Tamaño:", numeros.size);


// EJERCICIO 2: ELIMINAR DUPLICADOS

const numerosDuplicados = [
    1, 2, 3, 4, 5, 5,
    6, 7, 7, 8, 9, 10
];

const numerosUnicos = [...new Set(numerosDuplicados)];

console.log("Ejercicio 2:");
console.log(numerosUnicos);

// EJERCICIO 3: VERIFICAR DUPLICADOS

const tieneDuplicados = (arreglo) => {
    return arreglo.length !== new Set(arreglo).size;
};

console.log("Ejercicio 3:");
console.log(tieneDuplicados([1, 2, 3, 4, 5]));
console.log(tieneDuplicados([1, 2, 3, 3, 5]));


// EJERCICIO 4: INTERSECCIÓN

const conjuntoA = [1, 2, 3, 4, 5];
const conjuntoB = [4, 5, 6, 7, 8];

const setB = new Set(conjuntoB);

const interseccion = conjuntoA.filter(
    numero => setB.has(numero)
);

console.log("Ejercicio 4:");
console.log(interseccion);

// EJERCICIO 5: DIFERENCIA

const diferencia = conjuntoA.filter(
    numero => !setB.has(numero)
);

console.log("Ejercicio 5:");
console.log(diferencia);


// EJERCICIO 6: COMPARAR CONJUNTOS

const sonIguales = (arreglo1, arreglo2) => {
    const set1 = new Set(arreglo1);
    const set2 = new Set(arreglo2);

    if (set1.size !== set2.size) {
        return false;
    }

    return [...set1].every(
        numero => set2.has(numero)
    );
};

console.log("Ejercicio 6:");
console.log(sonIguales([1, 2, 3], [3, 2, 1]));
console.log(sonIguales([1, 2, 3], [4, 5, 6]));


// EJERCICIO 7: PALABRAS ÚNICAS

const contarPalabrasUnicas = (texto) => {
    const palabras = texto.split(" ");

    const palabrasUnicas = new Set(palabras);

    return palabrasUnicas.size;
};

const texto = "Hola mundo mundo de JavaScript";

console.log("Ejercicio 7:");
console.log(contarPalabrasUnicas(texto));


// EJERCICIO 8: LISTA DE INVITADOS

const invitados = new Set();

const agregarInvitado = (nombre) => {
    invitados.add(nombre);
};

const eliminarInvitado = (nombre) => {
    invitados.delete(nombre);
};

const mostrarInvitados = () => {
    console.log(invitados);
};

agregarInvitado("Ana");
agregarInvitado("Carlos");
agregarInvitado("Ana");

eliminarInvitado("Carlos");

console.log("Ejercicio 8:");
mostrarInvitados();


// BONUS: LOTERÍA

const generarNumerosUnicos = (cantidad) => {
    const numerosLoteria = new Set();

    while (numerosLoteria.size < cantidad) {
        const numero = Math.floor(Math.random() * 100) + 1;

        numerosLoteria.add(numero);
    }

    return numerosLoteria;
};

const numerosLoteria = generarNumerosUnicos(5);

console.log("Bonus:");
console.log(numerosLoteria);