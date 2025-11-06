//Exercício 1 — Armazenar 5 nomes
let nomes = [];
for (let i = 0; i < 5; i++) {
    let nome = prompt("Digite um nome:");
    nomes.push(nome);
}
alert(nomes);

//Exercício 2 — Somar 5 números
let numeros = [];
let soma = 0;
for (let i = 0; i < 5; i++) {
    let n = parseFloat(prompt("Digite um número:"));
    numeros.push(n);
    soma += n;
}
alert("A soma total é: " + soma);

//Exercício 3 — Maior número
let num = [];
let maior = -Infinity;
for (let i = 0; i < 5; i++) {
    let n = parseFloat(prompt("Digite um número:"));
    num.push(n);
    if (n > maior) {
        maior = n;
    }
}
alert("O maior número é: " + maior);

//Exercício 4 — Mostrar apenas os números pares
let numeros4 = [];
let pares = [];
for (let i = 0; i < 6; i++) {
    let n = parseInt(prompt("Digite um número:"));
    numeros4.push(n);
    if (n % 2 === 0) {
        pares.push(n);
    }
}
alert("Números pares: " + pares);

//Exercício 5 — Contar números maiores que 10
let numeros5 = [];
let cont = 0;
for (let i = 0; i < 8; i++) {
    let n = parseInt(prompt("Digite um número:"));
    numeros5.push(n);
    if (n > 10) {
        cont++;
    }
}
alert("Quantidade de números maiores que 10: " + cont);

//Exercício 6 — Média das notas
let notas = [];
let somaNotas = 0;
for (let i = 0; i < 4; i++) {
    let nota = parseFloat(prompt("Digite uma nota:"));
    notas.push(nota);
    somaNotas += nota;
}
let media = somaNotas / notas.length;
alert("A média final é: " + media);

//Exercício 7 — Buscar nome em uma lista
let nomes7 = [];
for (let i = 0; i < 5; i++) {
    let nome = prompt("Digite um nome:");
    nomes7.push(nome);
}
let busca = prompt("Digite um nome para buscar:");
if (nomes7.includes(busca)) {
    alert("O nome " + busca + " está na lista.");
} else {
    alert("O nome " + busca + " não está na lista.");
}

//Exercício 8 — Inverter a ordem
let numeros8 = [];
for (let i = 0; i < 5; i++) {
    let n = parseInt(prompt("Digite um número:"));
    numeros8.push(n);
}
alert("Ordem inversa: " + numeros8.reverse());

//Exercício 9 — Adicionar nomes com push()
let nomes9 = [];
for (let i = 0; i < 5; i++) {
    let nome = prompt("Digite um nome:");
    nomes9.push(nome);
}
alert("Nomes digitados: " + nomes9);

//Exercício 10 — Inserir números no início com unshift()
let numeros10 = [];
for (let i = 0; i < 5; i++) {
    let n = parseInt(prompt("Digite um número:"));
    numeros10.unshift(n);
}
alert("Array final: " + numeros10);

//Exercício 11 — Remover o último elemento com pop()
let nomes11 = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo"];
alert("Nomes atuais: " + nomes11);
nomes11.pop();
alert("Após remover o último: " + nomes11);

//Exercício 12 — Remover o primeiro elemento com shift()
let frutas = ["Maçã", "Banana", "Pera", "Uva", "Melancia"];
alert("Frutas: " + frutas);
frutas.shift();
alert("Após remover a primeira: " + frutas);

//Exercício 13 — Misturando tudo (push, unshift, pop, shift)
let nomes13 = [];
for (let i = 0; i < 3; i++) {
    let nome = prompt("Digite um nome (para adicionar no final):");
    nomes13.push(nome);
}
for (let i = 0; i < 3; i++) {
    let nome = prompt("Digite um nome (para adicionar no início):");
    nomes13.unshift(nome);
}
nomes13.shift();
nomes13.pop();
alert("Array final: " + nomes13);