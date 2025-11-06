// Crea una variable 'arreglo' (un vector/array) que inicialmente está vacía.
// Aquí se guardarán los números filtrados.
let arreglo = [] 
// El ciclo pide datos exactamente 10 veces (desde i=0 hasta i=9).
for (let i = 0; i < 10; i++){
    // Muestra una ventana emergente para que el usuario ingrese un número.
    // El mensaje indica qué número de la secuencia se está pidiendo (1, 2, 3...).
    let numero = prompt(`Ingrese un numero ${i+1}: `)
    // Revisa si el número ingresado por el usuario es mayor que 50.
    if (numero > 50){
        // Si el número es mayor a 50, se agrega al final del 'arreglo' (vector).
        // Los números menores o iguales a 50 simplemente se ignoran.
        arreglo.push(numero)
    }
}
// Una vez que el ciclo termina las 10 repeticiones, imprime el contenido final
// del 'arreglo', mostrando solo los números que superaron el filtro de 50.
console.log(arreglo);