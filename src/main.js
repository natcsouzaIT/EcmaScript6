const nomes = ["Paula", "Wagner", "Gian", "Natália", "Maria"];
const notas = [7, 5, 6, 8, 4];

const alunos = nomes.map((nome, i) => ({ nome, nota: notas[i] }));

function filtrarAprovados(lista) {
  return lista.filter(function(aluno) {return aluno.nota >= 6;  });
}

const aprovados = filtrarAprovados(alunos);
console.log(aprovados);