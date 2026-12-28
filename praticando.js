(function() {
    function calcularMedia() {
        let total = 0;
        let qtd = arguments.length;
        for (let i = 0; i < arguments.length; i++) {
            if(typeof arguments[i] !== 'number') {
                throw Error('Todos os argumentos devem ser números');
            }
            total += arguments[i];
        }
        return total / qtd || 0;
    }

    let media = calcularMedia(12, 4)
    console.log(media);
})()