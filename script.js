document.addEventListener("DOMContentLoaded", function () {

    const textos = [
        "Estudante & Desenvolvedora"
    ];

    let contador = 0;
    let letra = 0;

    const typing = document.getElementById("typing");

    function apagar() {

        if (!typing) return;

        if (typing.innerHTML.length > 0) {

            typing.innerHTML = typing.innerHTML.slice(0, -1);

            setTimeout(apagar, 50);
        } else {

            letra = 0;

            setTimeout(escrever, 500);
        }
    }

    function escrever() {

        if (!typing) return;

        if (letra < textos[contador].length) {

            typing.innerHTML += textos[contador].charAt(letra);

            letra++;

            setTimeout(escrever, 100);
        } else {

            setTimeout(apagar, 1800);
        }
    }

    function reveal() {

        const reveals = document.querySelectorAll(".reveal");

        for (let i = 0; i < reveals.length; i++) {

            const alturaTela = window.innerHeight;
            const topo = reveals[i].getBoundingClientRect().top;
            const visivel = 100;

            if (topo < alturaTela - visivel) {

                reveals[i].classList.add("active");
            }
        }
    }

    const topbar = document.getElementById("topbar");
    const linksMenu = Array.from(
        document.querySelectorAll(".topbar-links a")
    );

    const secoes = linksMenu
        .map(function (link) {

            return document.getElementById(
                link.getAttribute("href").replace("#", "")
            );
        })
        .filter(Boolean);

    function atualizarMenu() {

        const posicao = window.scrollY + 160;

        let secaoAtual = "";

        secoes.forEach(function (secao) {

            if (secao.offsetTop <= posicao) {

                secaoAtual = secao.id;
            }
        });

        const fimDaPagina =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 4;

        if (fimDaPagina && secoes.length > 0) {

            secaoAtual = secoes[secoes.length - 1].id;
        }

        linksMenu.forEach(function (link) {

            const estaAtivo =
                link.getAttribute("href") === "#" + secaoAtual;

            link.classList.toggle("ativo", estaAtivo);

            if (estaAtivo) {

                link.setAttribute("aria-current", "true");
            } else {

                link.removeAttribute("aria-current");
            }
        });

        if (topbar) {

            topbar.classList.toggle(
                "compacta",
                window.scrollY > 20
            );
        }

        reveal();
    }

    window.addEventListener("scroll", atualizarMenu, {
        passive: true
    });

    window.addEventListener("resize", atualizarMenu);

    const ano = document.getElementById("ano");

    if (ano) {

        ano.textContent = new Date().getFullYear();
    }

    escrever();
    atualizarMenu();
});
