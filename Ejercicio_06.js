// Se establece la cantidad fija de boletos a revisar.
let cantidad_boletas = 15;
// Se define la edad mínima requerida (18 años).
let edad_minima = 18;
// Se indica que la película actual es para adultos (la restricción está activa).
let pelicula_adultos = true;
// Se crea la lista (vector) de edades de los 15 compradores a simular.
let edades = [25, 30, 12, 40, 50, 20, 35, 15, 60, 22, 19, 28, 33, 45, 21]
// El ciclo 'for' se ejecuta 15 veces (una vez por cada boleto/comprador).
for (let i = 1; i <= cantidad_boletas; i++){
    // Se toma la edad de la lista 'edades' que corresponde a la venta actual.
    let edad_comprador = edades[i - 1]
    // Se anuncia qué venta se está revisando y la edad del comprador.
    console.log(`Revisando venta ${i+1}: edad = ${edad_comprador}`)
    // Se verifica si la película es para adultos Y (&&) la edad es menor a la mínima.
    if (pelicula_adultos && edad_comprador < edad_minima){
        // Si la condición se cumple, se rechaza la venta.
        console.log(`Rechazado, la persona es menor de edad`)
        // 'continue' hace que el código salte lo que sigue y pase
        // inmediatamente a revisar el siguiente boleto (la siguiente repetición del ciclo).
        continue
    }
    // Si la condición de rechazo no se cumplió (el comprador es mayor).
    else {
        // Se aprueba la venta.
        console.log(`Venta aprobada, disfrute su pelicula`);
    }
}