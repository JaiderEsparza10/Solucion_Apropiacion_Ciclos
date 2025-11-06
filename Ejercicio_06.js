let cantidad_boletas = 15;
let edad_minima = 18;
let pelicula_adultos = true;
let edades = [25, 30, 12, 40, 50, 20, 35, 15, 60, 22, 19, 28, 33, 45, 21]

for (let i = 1; i <= cantidad_boletas; i++){
    let edad_comprador = edades[i - 1]
    console.log(`Revisando venta ${i+1}: edad = ${edad_comprador}`)
    if (pelicula_adultos && edad_comprador < edad_minima){
        console.log(`Rechazado, la persona es menor de edad`);
        continue
    }
    else {
        console.log(`Venta aprobada, disfrute su pelicula`);
        
    }
}