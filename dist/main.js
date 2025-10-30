"use strict";

var nomes = ["Paula", "Wagner", "Gian", "Natália", "Maria"];
var notas = [7, 5, 6, 8, 4];
var alunos = nomes.map(function (nome, i) {
  return {
    nome: nome,
    nota: notas[i]
  };
});
function filtrarAprovados(lista) {
  return lista.filter(function (aluno) {
    return aluno.nota >= 6;
  });
}
var aprovados = filtrarAprovados(alunos);
console.log(aprovados);