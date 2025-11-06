// Iniciamos un ciclo 'for' exterior para los Corredores.
// El ciclo irá desde el corredor 0 hasta el 7 (un total de 8 corredores).
for (let i = 0; i < 8; i++){
    // Al inicio de cada repetición del ciclo exterior, anunciamos qué corredor empieza.
    console.log(`Inició el corredor ${i}`);
    // Ahora iniciamos un ciclo 'for' interior para las Vueltas de cada corredor.
    // Este ciclo va desde la vuelta 0 hasta la 3 (un total de 4 vueltas).
    for (let j = 0; j < 4; j++){
        // Creamos una variable 'estado' para guardar la respuesta del usuario.
        // Se le pregunta al usuario si el corredor se encuentra cansado.
        let estado = prompt(`Vuelta ${i} ¿se encuentra cansado? si / no: `)
        // Convertimos la respuesta de texto ("si" o "no") a un valor Booleano (true o false).
        // Si la respuesta es "si", la variable 'estado_cansado' será true.
        let estado_cansado = (estado == "si") ? true : false
        // Creamos una condición 'if' para verificar si el corredor está cansado.
        if (estado_cansado == true){
            // Si está cansado, se muestra el mensaje.
            console.log(`El corredor esta cansado`);
            // Usamos 'break' para romper inmediatamente solo el ciclo de las vueltas (el ciclo 'j').
            // Esto detiene a este corredor, pero el ciclo principal (el 'i') continuará con el siguiente corredor.
            break
        }
        // En caso de que el corredor NO esté cansado.
        else{
            // La instrucción 'continue' salta el resto de la ejecución en esta vuelta
            // y pasa inmediatamente a la siguiente vuelta del mismo corredor (j++).
            continue 
        }
    }
}