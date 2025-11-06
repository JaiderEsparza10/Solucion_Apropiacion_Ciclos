// Declaramos 2 variables que vamos a utilizar y a su vez
// le asignaremos unos valores, a suma el 0
// y a numero_final un valor null
let suma_total = 0;
let numero_final = null;
// Seguido usamos un bucle "for" donde declaramos una variable
// luego una condición y es que el bucle va de 0 a 100 
// por ultimo el incremento
for (let i = 0; i < 100; i++){
    // Ahora usaremos una condición utilizando "if"
    // En esta condición comprobaremos 2 cosas
    // 1. que el numero sea mayor que 90 
    // 2. que ese numero sea par
    if (i > 90 && i % 2 == 0){
        // En caso de que esa condición se cumpla, mostraremos el siguiente mensaje
        console.log(`La condición ha sido cumplida: el numero ${i} es mayor a 90`);
        // Luego al valor que era null, le añadiremos el valor de i
        numero_final = i
        // Luego romperemos el ciclo
        break
    }
    // En esta operación estamos sumando todos los numeros y lo almacenamos en la suma total
    suma_total += i
}
// Por ultimo, para comprobar que la suma fue interrumpida, usaremos la siguiente condición
if (numero_final){
    // Si se cumple, mostramos el siguiente mensaje
    console.log(`La suma fue interrumpida por el numero ${numero_final}`);
}