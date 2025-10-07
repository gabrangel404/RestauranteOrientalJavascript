async function carregarDetalhes() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  async function infosApi() {
    const resposta = await fetch(`https://tech4japa.fly.dev/produtos/${id}`);
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const produto = await resposta.json();

    const produtos = document.querySelector(".sushi");
    const img = produtos.querySelector("img");
    const nome = produtos.querySelector("h1");
    const desc = produtos.querySelector("p");

    img.src = produto.imagem;
    nome.textContent = produto.produto;
    desc.textContent = produto.descricao;
  }

  infosApi();
}

function validarFormulario() {
  const form = document.querySelector(".formulario");
  const email = document.querySelector("#email");
  const termos = document.querySelector("#termos");
  const termosBox = document.querySelector(".termos");

  if (!form || !email || !termos || !termosBox) return;

  let emailErro = document.querySelector("#email-erro");
  if (!emailErro) {
    emailErro = document.createElement("span");
    emailErro.id = "email-erro";
    emailErro.style.color = "#FF0000";
    emailErro.style.display = "none";
    email.insertAdjacentElement("afterend", emailErro);
  }

  let termosErro = document.querySelector("#termos-erro");
  if (!termosErro) {
    termosErro = document.createElement("span");
    termosErro.id = "termos-erro";
    termosErro.style.color = "#FF0000";
    termosErro.style.display = "none";
    termosBox.insertAdjacentElement("afterend", termosErro);
  }

  function limpar() {
    emailErro.style.display = "none";
    emailErro.textContent = "";
    termosErro.style.display = "none";
    termosErro.textContent = "";
    termos.style.backgroundColor = "";
    termosBox.style.backgroundColor = "";
  }

  function validarEmail(v) {
    if (!v || v.length < 10) return false;
    const ats = (v.match(/@/g) || []).length;
    if (ats !== 1) return false;
    const [, domain] = v.split("@");
    if (!domain || domain.indexOf(".") === -1) return false;
    return true;
  }

  email.addEventListener("input", () => {
    emailErro.style.display = "none";
    emailErro.textContent = "";
  });

  termos.addEventListener("change", () => {
    if (termos.checked) {
      termos.style.backgroundColor = "";
      termosBox.style.backgroundColor = "";
      termosErro.style.display = "none";
      termosErro.textContent = "";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    limpar();

    let value = (email.value || "").trim();

    if (!value) {
      const preenchido = window.prompt("Digite seu e-mail para receber promoções:");
      if (!preenchido || !preenchido.trim()) {
        emailErro.textContent = "Por favor, informe seu e-mail.";
        emailErro.style.display = "block";
        return;
      }
      value = preenchido.trim();
      email.value = value;
    }

    if (!validarEmail(value)) {
      emailErro.textContent = 'E-mail inválido. Regras: mínimo de 10 caracteres, apenas um "@" e pelo menos um "." após o "@".';
      emailErro.style.display = "block";
      return;
    }

    if (!termos.checked) {
      termos.style.backgroundColor = "#FF0000";
      termosBox.style.backgroundColor = "#FF0000";
      termosErro.textContent = "Você precisa aceitar os termos de uso";
      termosErro.style.display = "block";
      return;
    }

    alert(`E-mail “${value}” cadastrado com sucesso!`);
    form.reset();
    limpar();
  });
}

carregarDetalhes();
validarFormulario();
