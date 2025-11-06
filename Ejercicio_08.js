// Iniciamos un bucle "For" con el cual podremos obtener
// la información de las 5 personas
for (let i = 0; i < 5; i++){
    // Pediremos sus datos, los cuales seran
    // Nombre y edad
    let nombre = prompt(`Ingrese el nombre de la persona ${i + 1}: `)
    let edad = prompt(`Ingrese la edad de ${nombre}: `)
    // Ahora para comprobar que esa persona es mayor de edad 
    // ya que necesitamos saberlo, porque el ejercicio lo indica
    // Usamos "if" con la condición de que la edad debe ser mayor a 18
    if (edad >= 18){
        // Si dicha condición se cumple
        // Al final del "For" se mostrará la información de las personas
        // las cuales son mayores de edad
        console.log(`La persona es mayor de edad`);
        console.log(`--- DATOS ---`);
        console.log(`Nombre: ${nombre}`);
        console.log(`Edad: ${edad}`);
    }
}