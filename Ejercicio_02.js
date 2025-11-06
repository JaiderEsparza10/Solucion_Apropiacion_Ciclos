// El ciclo revisará a 5 estudiantes, empezando por el número 1.
for (let i = 1; i <= 5; i++){
    // Pide al usuario (o guardia) si el estudiante trae su carnet.
    let respuesta = prompt(`¿Trae su carnet? si / no: `)
    // Convierte el texto "si" en el estado 'true' (tiene carnet) o 'false' (no tiene).
    let estado_carnet = (respuesta == "si") ? true : false;
    // Si el estado es verdadero (trae carnet)...
    if (estado_carnet == true){
        // salta inmediatamente al siguiente estudiante (i++). Se asume acceso.
        continue 
    }
    // Si el estado es falso (no trae carnet)...
    else {
        // se le niega el acceso.
        console.log(`Acceso denegado`);
        // de nuevo, salta al siguiente estudiante (i++).
        // Y se continua el codigo
        continue 
    }
}