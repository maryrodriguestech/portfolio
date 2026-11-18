document.addEventListener("DOMContentLoaded", function () {

    document.body.classList.add("pagina-eixo");

    const secao = document.querySelector("section");
    const titulo = secao ? secao.querySelector(".titulo") : null;

    if (!document.querySelector(".eixo-voltar")) {

        const voltar = document.createElement("a");

        voltar.className = "eixo-voltar";
        voltar.href = "index.html";
        voltar.textContent = "Voltar ao portfólio";

        document.body.appendChild(voltar);
    }

    if (titulo && !document.querySelector(".eixo-subtitulo")) {

        const subtitulo = document.createElement("p");

        subtitulo.className = "eixo-subtitulo";
        subtitulo.textContent = "Atividades e materiais desenvolvidos neste eixo.";

        titulo.insertAdjacentElement("afterend", subtitulo);
    }

    const imagens = Array.from(
        document.querySelectorAll(".mini-card img")
    );

    imagens.forEach(function (imagem, indice) {

        imagem.loading = "lazy";
        imagem.decoding = "async";

        if (!imagem.alt) {

            imagem.alt = "Atividade " + (indice + 1);
        }

        imagem.style.animationDelay = (indice * 0.05) + "s";
    });

    if (imagens.length > 0) {

        criarLightbox(imagens);
    }

    configurarCards();
    configurarEstrelas();
});



function criarLightbox(imagens) {

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Visualização da atividade");

    lightbox.innerHTML =
        '<button type="button" class="lightbox-fechar" aria-label="Fechar">&times;</button>' +
        '<button type="button" class="lightbox-nav lightbox-anterior" aria-label="Imagem anterior">&#10094;</button>' +
        '<img class="lightbox-imagem" alt="">' +
        '<button type="button" class="lightbox-nav lightbox-proxima" aria-label="Próxima imagem">&#10095;</button>';

    document.body.appendChild(lightbox);

    const imagemAmpliada = lightbox.querySelector(".lightbox-imagem");
    const botaoAnterior = lightbox.querySelector(".lightbox-anterior");
    const botaoProxima = lightbox.querySelector(".lightbox-proxima");

    let indiceAtual = 0;

    if (imagens.length < 2) {

        botaoAnterior.hidden = true;
        botaoProxima.hidden = true;
    }

    function abrir(indice) {

        indiceAtual = indice;

        const origem = imagens[indice];

        imagemAmpliada.src = origem.currentSrc || origem.src;
        imagemAmpliada.alt = origem.alt || "Atividade ampliada";

        lightbox.classList.add("ativo");
        document.body.classList.add("lightbox-aberto");
    }

    function fechar() {

        lightbox.classList.remove("ativo");
        document.body.classList.remove("lightbox-aberto");
    }

    function trocar(passo) {

        abrir(
            (indiceAtual + passo + imagens.length) % imagens.length
        );
    }

    imagens.forEach(function (imagem, indice) {

        imagem.setAttribute("tabindex", "0");
        imagem.setAttribute("role", "button");
        imagem.setAttribute("aria-label", "Ampliar atividade " + (indice + 1));

        imagem.addEventListener("click", function () {

            abrir(indice);
        });

        imagem.addEventListener("keydown", function (evento) {

            if (evento.key === "Enter" || evento.key === " ") {

                evento.preventDefault();
                abrir(indice);
            }
        });
    });

    lightbox.querySelector(".lightbox-fechar")
        .addEventListener("click", fechar);

    botaoAnterior.addEventListener("click", function () {

        trocar(-1);
    });

    botaoProxima.addEventListener("click", function () {

        trocar(1);
    });

    lightbox.addEventListener("click", function (evento) {

        if (evento.target === lightbox) {

            fechar();
        }
    });

    document.addEventListener("keydown", function (evento) {

        if (!lightbox.classList.contains("ativo")) return;

        if (evento.key === "Escape") fechar();
        if (evento.key === "ArrowLeft") trocar(-1);
        if (evento.key === "ArrowRight") trocar(1);
    });
}



function configurarCards() {

    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        card.addEventListener("mousemove", function (evento) {

            const rect = card.getBoundingClientRect();

            const x = evento.clientX - rect.left;
            const y = evento.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 18;
            const rotateY = (centerX - x) / 18;

            card.style.transform =
                "perspective(1000px) " +
                "rotateX(" + rotateX + "deg) " +
                "rotateY(" + rotateY + "deg) " +
                "scale(1.04)";
        });

        card.addEventListener("mouseleave", function () {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
        });
    });
}



function configurarEstrelas() {

    if (!window.matchMedia("(hover: hover)").matches) return;

    let ultimaEstrela = 0;

    document.addEventListener("mousemove", function (evento) {

        const agora = Date.now();

        if (agora - ultimaEstrela < 40) return;

        ultimaEstrela = agora;

        const estrela = document.createElement("div");

        estrela.classList.add("estrela");

        estrela.style.left = evento.pageX + "px";
        estrela.style.top = evento.pageY + "px";

        document.body.appendChild(estrela);

        setTimeout(function () {

            estrela.remove();
        }, 700);
    });
}
