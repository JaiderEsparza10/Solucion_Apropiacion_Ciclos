for (let i = 1; i <= 5; i++){
    let respuesta = prompt(`¿Trae su carnet? si / no: `)
    let estado_carnet = (respuesta == "si") ? true : false;
    if (estado_carnet == true){
        continue
    }
    else {
        console.log(`Acceso denegado`);
        continue
    }
}