for (let i = 0; i < 5; i++){
    let nombre = prompt(`Ingrese el nombre de la persona ${i + 1}: `)
    let edad = prompt(`Ingrese la edad de ${nombre}: `)
    if (edad >= 18){
        console.log(`La persona es mayor de edad`);
        console.log(`--- DATOS ---`);
        console.log(`Nombre: ${nombre}`);
        console.log(`Edad: ${edad}`);
    }
}