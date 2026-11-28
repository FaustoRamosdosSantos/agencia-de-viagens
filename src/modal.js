// Modal de aviso: explica o contexto do projeto para quem entra no site.
export function modal() {
  return `
<dialog class="modal" id="aviso" aria-labelledby="aviso-titulo">
  <h2 id="aviso-titulo">Sobre este projeto</h2>

  <p>
    Este é um site de demonstração, parte do meu portfólio. Ele é baseado em um site
    que desenvolvi para uma cliente.
  </p>
  <p>
    Nesta versão, alterei o nome, os textos e outros conteúdos para criar uma versão
    autoral do site. Esta versão também tem um repositório público, onde você pode ver
    meu código e o histórico de commits.
  </p>

  <div class="modal__acoes">
    <a href="https://pontoaltoviagens.com.br/" target="_blank" rel="noopener">Ver o site da cliente</a>
    <a href="https://github.com/FaustoRamosdosSantos/agencia-de-viagens" target="_blank" rel="noopener">Ver o código</a>

    <!-- method="dialog" faz o botão fechar o modal -->
    <form method="dialog">
      <button class="modal__fechar">Fechar</button>
    </form>
  </div>
</dialog>
`;
}
