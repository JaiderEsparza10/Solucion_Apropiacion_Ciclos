// El ciclo 'for' empieza en 1 (i=1) y va hasta el 20 (i<=20).
// 'i' aumenta en 1 en cada paso (i++).
for(let i = 1; i <= 20; i++){
    // Revisa si el número 'i' es múltiplo de 3. 
    // Usamos '%' (módulo): si la división por 3 no deja residuo (es igual a 0), es múltiplo.
    if (i % 3 == 0){
        // Solo si la condición de arriba es verdadera, se muestra el número.
        console.log(`Los multiplos encontrados son ${i}`);
    }
    // Si no es múltiplo, el código salta esta parte y va al siguiente número (i++).
}