for (let i = 0; i < 8; i++){
    console.log(`Inició el corredor ${i}`);
    for (let j = 0; j < 4; j++){
        let estado = prompt(`Vuelta ${i} ¿se encuentra cansado? si / no: `)
        let estado_cansado = (estado == "si") ? true : false
        if (estado_cansado == true){
            console.log(`El corredor esta cansado`);
            break
        }
        else{
            continue
        }
    }
}