let saldo = prompt(`Ingresar el saldo: `)
while (saldo > 0){
    let retiro = prompt(`Ingrese cuanto desea retirar: `)
    if (retiro <= saldo){
        console.log(`Retiro Exitoso`);
        saldo -= retiro
        console.log(`El retiro fue exitoso`);
    }
    else {
        console.log(`Tu saldo no es suficiente`);
    }
}