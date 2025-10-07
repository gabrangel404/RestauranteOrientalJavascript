function contador() {
    const meiaNoite = new Date;
    meiaNoite.setHours(24, 0, 0, 0)

    function atualizarContagem() {
        const agora = new Date;
        const falta = meiaNoite - agora;
        const horas = Math.floor((falta / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((falta / (1000 * 60)) % 60);
        const segundos = Math.floor((falta / 1000) % 60);

        let contador = document.getElementById("contador").innerHTML = `<h1>As ofertas exclusivas terminam em:</h1> <h1>${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}</h1>`;
            
        if (falta <= 0) {
        contador = document.getElementById("contador").innerHTML = "Acabaram as ofertas"
        clearInterval(intervalo)
        return;
        }
    }

    atualizarContagem();
    const intervalo = setInterval(atualizarContagem, 1000);
}

contador();