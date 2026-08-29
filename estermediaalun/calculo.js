function calcularSituacao(media) {
  if (media < 2) {
    return "Reprovado";
  } else if (media < 4) {
    return "Exame";
  } else if (media < 6) {
    return "Recuperação";
  } else if (media < 8) {
    return "Aprovado";
  } else {
    return "Aprovado com Louvor";
  }
}

function calcularMedia (nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

const calcular = document.getElementById("calcular");

calcular.addEventListener("click", function() {
    const aluno = document.getElementById("aluno").value;
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);

    const media = calcularMedia (nota1, nota2, nota3);
    const situacao = calcularSituacao(media);

    const resultado = document.getElementById("resultado");
    resultado.textContent = "Aluno: " + aluno + " / Média: " + media.toFixed(2)
    resultado.textContent = "Aluno: " + aluno + " / Média: " + media.toFixed(2) + " / Situação: " + situacao;
});