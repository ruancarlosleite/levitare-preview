/**
 * LEVITARE | INTERAÇÕES DA INTERFACE
 *
 * Responsabilidades: menu mobile, animações de entrada, progresso de leitura,
 * janela de cursos e ampliação de fotos. Não coleta dados nem envia formulários.
 * Carregado com defer no HTML: os elementos já existem quando o script roda.
 * As classes e IDs abaixo fazem parte da integração com o HTML e o CSS.
 */

// 01. MENU MOBILE ------------------------------------------------------------
// Alterna o menu e mantém aria-expanded em sincronia para acessibilidade.
document.documentElement.classList.add('js');

const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');

menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Fechar ×' : 'Menu ☰';
});

// Fecha o menu ao selecionar um link.
nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = 'Menu ☰';
    });
});

// 02. ANIMAÇÕES NA ROLAGEM ----------------------------------------------------
// Elementos .reveal aparecem ao entrar na tela; o efeito roda apenas uma vez.
// Ajuste duração e deslocamento em styles.css, na seção de animações.
const reveal = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const ob = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                ob.unobserve(entry.target);
            }
        });
    }, { threshold: .08 });

    reveal.forEach((node) => ob.observe(node));
} else {
    // Compatibilidade: exibe o conteúdo mesmo sem IntersectionObserver.
    reveal.forEach((node) => node.classList.add('in'));
}

// 03. BARRA DE PROGRESSO ------------------------------------------------------
// Atualiza a largura da barra conforme a posição de rolagem da página.
const progress = document.querySelector('.progress');

function scrollProgress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
}

addEventListener('scroll', scrollProgress, { passive: true });
addEventListener('resize', scrollProgress);

// 04. ABERTURA DE JANELAS -----------------------------------------------------
// data-dialog deve conter o ID do <dialog> que o botão abre.
document.querySelectorAll('[data-dialog]').forEach((button) => {
    button.addEventListener('click', () => {
        document.getElementById(button.dataset.dialog).showModal();
    });
});

// 05. GALERIA DO ESPAÇO -------------------------------------------------------
// Copia a imagem selecionada para a janela de ampliação, sem alterar o arquivo.
const gallery = document.getElementById('galleryDialog');

document.querySelectorAll('.gallery-item').forEach((button) => {
    button.addEventListener('click', () => {
        const image = button.querySelector('img');
        gallery.querySelector('img').src = image.src;
        gallery.querySelector('img').alt = image.alt;
        gallery.showModal();
    });
});

// 06. FECHAMENTO DAS JANELAS --------------------------------------------------
// Fecha pelo botão .close ou ao clicar no fundo da janela.
// A tecla Esc já é tratada pelo <dialog> nativo do navegador.
document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});
