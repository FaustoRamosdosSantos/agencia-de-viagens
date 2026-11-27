// Hero: topo do site, com o logo e o nome da agência.
const base = import.meta.env.BASE_URL;

export function hero() {
  return `
<!-- ===== HERO: logo e nome ===== -->
<header class="hero" id="topo">
  <img class="hero__logo" src="${base}marca.png" alt="" width="1254" height="1254" />
    <p class="hero__sub">Viagens &amp; Turismo</p>
</header>
`;
}
