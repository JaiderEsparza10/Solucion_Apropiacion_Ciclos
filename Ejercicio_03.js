let arreglo = []
for (let i = 0; i < 10; i++){
    let numero = prompt(`Ingrese un numero ${i+1}: `)
    if (numero > 50){
        arreglo.push(numero)
    }
}
console.log(arreglo);
