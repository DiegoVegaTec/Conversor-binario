// Función para convertir de Número Natural a Binario
function convertirNaturalABinario() {
    const naturalInput = document.getElementById('naturalInput').value;
    const resultadoDiv = document.getElementById('binarioResultado');

    if (naturalInput === '') {
        resultadoDiv.innerText = '0';
        return;
    }

    const numero = parseInt(naturalInput, 10);

    if (numero < 0) {
        resultadoDiv.innerText = 'Usa números positivos';
        return;
    }

    // Conversión usando el método nativo toString(2)
    resultadoDiv.innerText = numero.toString(2);
}

// Función para convertir de Binario a Número Natural
function convertirBinarioANatural() {
    const binarioInput = document.getElementById('binarioInput').value.trim();
    const resultadoDiv = document.getElementById('naturalResultado');

    if (binarioInput === '') {
        resultadoDiv.innerText = '0';
        return;
    }

    // Validar mediante expresión regular que solo contenga 0 y 1
    const esBinario = /^[01]+$/.test(binarioInput);

    if (!esBinario) {
        resultadoDiv.innerText = '¡Binario inválido! Solo 0 y 1';
        resultadoDiv.style.color = '#f87171'; // Cambia a rojo temporalmente por error
        return;
    }

    resultadoDiv.style.color = '#4ade80'; // Color verde normal
    
    // Conversión usando parseInt con base 2
    const numeroNatural = parseInt(binarioInput, 2);
    resultadoDiv.innerText = numeroNatural;
}