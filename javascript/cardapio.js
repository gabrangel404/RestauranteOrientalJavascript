async function api() {
  const url = "https://tech4japa.fly.dev/produtos";
  const resposta = await fetch(url);
  const comidas = await resposta.json();
  const minhasComidas = comidas.filter(item => item.nome === "GabrielR");
  const cards  = document.querySelectorAll(".produtos");

  cards.forEach((card, i) => {
    const comida = minhasComidas[i];
    if (!comida) {
      return;
    }

    const img  = card.querySelector(".imagem");
    const nome = card.querySelector(".nome");
    const desc = card.querySelector(".descricao");
    const link = card.querySelector(".botao a");

    img.src = comida.imagem;
    img.alt = comida.produto;
    nome.textContent = comida.produto;
    desc.textContent = comida.descricao;
    card.dataset.id = comida.id;
  link.href = `detalhes.html?id=${comida.id}`;
  });
}

api();
