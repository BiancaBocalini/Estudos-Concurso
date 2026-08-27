const elementos = document.querySelectorAll(".reveal");

function mostrarElementos() {

    elementos.forEach(function(elemento) {

        const posicao =
            elemento.getBoundingClientRect().top;

        const alturaTela =
            window.innerHeight;

        if (posicao < alturaTela - 100) {
            elemento.classList.add("visible");
        }

    });

}

window.addEventListener("scroll", mostrarElementos);

window.addEventListener("load", mostrarElementos);