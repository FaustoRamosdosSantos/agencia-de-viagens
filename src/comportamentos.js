// Comportamentos do site: carrossel, animação de entrada no scroll e menu.
// Precisa rodar DEPOIS que o main.js desenha as seções (ver main.js).
import Swiper from "swiper/bundle";
import "swiper/css/bundle";

function iniciarCarrossel() {
  new Swiper("#galeria", {
    slidesPerView: 1.08,
    spaceBetween: 16,
    grabCursor: true, // arraste com o mouse no desktop
    speed: 600,
    pagination: {
      el: ".gallery__dots",
      clickable: true,
    },
    navigation: {
      nextEl: ".nav-arrow--next",
      prevEl: ".nav-arrow--prev",
    },
    breakpoints: {
      // quantos cards aparecem por largura de tela
      768: { slidesPerView: 1.6, spaceBetween: 24 },
      1024: { slidesPerView: 2.2, spaceBetween: 28 },
    },
  });
}

function iniciarReveal() {
  const alvos = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    alvos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  alvos.forEach((el) => observador.observe(el));
}

function iniciarModal() {
  const aviso = document.querySelector("#aviso");

  // Se a pessoa já fechou o aviso nesta aba, não abre de novo
  if (sessionStorage.getItem("avisoFechado")) return;

  // "close" acontece com o botão Fechar ou com a tecla Esc
  aviso.addEventListener("close", () => {
    sessionStorage.setItem("avisoFechado", "sim");
  });

  aviso.showModal();
}

export function iniciarComportamentos() {
  iniciarCarrossel();
  iniciarReveal();
  iniciarModal();
}
