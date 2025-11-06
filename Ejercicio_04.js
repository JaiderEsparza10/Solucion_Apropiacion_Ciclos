// Declaramos una variable y a su vez le asignamos
// el valor que ingresa el usuario
let saldo = prompt(`Ingresar el saldo: `)
// Seguido inciamos un ciclo "While" en donde determinaremos el saldo
while (saldo > 0){
    // Ahora creamos una variable en donde almacenaremos el valor 
    // que va a retirar el usuario
    let retiro = prompt(`Ingrese cuanto desea retirar: `)
    // Seguido creamos una condicion "if" 
    // en esta condición podremos comprobar si el usuario tiene
    // el dinero suficiente para poder retirar
    if (retiro <= saldo){
        // Si la condición anterior se cumple
        // se mostrará el siguiente mensaje
        console.log(`Retiro Exitoso`);
        // Luego se restará el saldo 
        saldo -= retiro
        // Por ultimo confirmaremos el retiro
        console.log(`El retiro fue exitoso`);
    }
    // En caso de que no se cumpla
    else {
        // Se mostrar al usuario que no se podra retirar el dinero
        console.log(`Tu saldo no es suficiente`);
    }
}