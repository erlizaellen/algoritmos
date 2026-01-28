const readline = require("readline-sync");

let valorEmprestimo = Number(readline.question("Digite o valor do emprestimo: "));
let parcelas = Number(readline.question("Digite a quantidade de parcelas: "));

const juros = valorEmprestimo * 0.20;
const valorTotal = valorEmprestimo + juros;
const valorParcela = valorTotal / parcelas;

console.log("Valor do emprestimo: R$ " + valorEmprestimo);
console.log("Juros (20%): R$ " + juros);
console.log("Valor total a pagar: R$ " + valorTotal);
console.log("Valor de cada parcela: R$ " + valorParcela);
