const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5.5 },
  { nome: "Carla", nota: 9.2 },
  { nome: "Diego", nota: 6 },
  { nome: "Elaine", nota: 4.8 }
];

function filtraAlunosAprovados(listaDeAlunos) {
  return listaDeAlunos.filter((aluno) => aluno.nota >= 6);
}

function criaItemAluno(aluno) {
  const item = document.createElement("li");
  item.className = "numbers-item";
  item.innerHTML = `
    <span>${aluno.nome}</span>
    <strong>${aluno.nota}</strong>
  `;
  return item;
}

function renderizaLista(elemento, listaDeAlunos) {
  elemento.innerHTML = "";
  listaDeAlunos.forEach((aluno) => {
    elemento.appendChild(criaItemAluno(aluno));
  });
}

const listaAlunos = document.getElementById("lista-alunos");
const listaAprovados = document.getElementById("lista-aprovados");
const alunosAprovados = filtraAlunosAprovados(alunos);

renderizaLista(listaAlunos, alunos);
renderizaLista(listaAprovados, alunosAprovados);

console.log("Todos os alunos:", alunos);
console.log("Alunos aprovados:", alunosAprovados);
