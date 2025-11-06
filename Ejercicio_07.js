let suma = 0;
let numero_final = null;
for (let i = 0; i < 100; i++){
    if (i > 90 && i % 2 == 0){
        console.log(`La condición ha sido cumplida: el numero ${i} es mayor a 90`);
        numero_final = i
        break
    }
    suma_total += i
}
if (numero_final){
    console.log(`La suma fue interrumpida por el numero ${numero_final}`);
}