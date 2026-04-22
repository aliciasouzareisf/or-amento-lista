let tarefas = [];

function adicionarTarefa() {
  let nome = document.getElementById("nome").value;
  let horas = parseFloat(document.getElementById("horas").value);
  let valorHora = parseFloat(document.getElementById("valorHora").value);

  if (!nome || isNaN(horas) || horas <= 0) {
    alert("Preencha corretamente!");
    return;
  }

  let valor = horas * valorHora;

  tarefas.push({
    nome,
    horas,
    valor
  });

  document.getElementById("nome").value = "";
  document.getElementById("horas").value = "";

  atualizarLista();
}

function atualizarLista() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  let total = 0;

  tarefas.forEach((t, index) => {
    total += t.valor;

    let div = document.createElement("div");
    div.classList.add("lista-item");

    div.innerHTML = `
      <span>${t.nome}</span>
      <span>${t.horas}h</span>
      <span>R$ ${t.valor.toFixed(2)}</span>
      <button onclick="remover(${index})">
      <img src= "imagens/lixeira.png"  width="15" height="15">
      </button>
    `;

    lista.appendChild(div);
  });

  document.getElementById("total").innerText = total.toFixed(2);
}

function remover(index) {
  tarefas.splice(index, 1);
  atualizarLista();
}

function mostrarOrcamento() {
  let div = document.getElementById("orcamento");
  let lista = document.getElementById("listaOrcamento");

  lista.innerHTML = "";

  let total = 0;

  tarefas.forEach(t => {
    total += t.valor;

    let item = document.createElement("div");
    item.classList.add("lista-item");

    item.innerHTML = `
      <span>${t.nome}</span>
      <span>${t.horas}h</span>
      <span>R$ ${t.valor.toFixed(2)}</span>
    `;

    lista.appendChild(item);
  });

  document.getElementById("totalOrcamento").innerText = total.toFixed(2);

  div.style.display = "block";
  div.scrollIntoView({ behavior: "smooth" });
}