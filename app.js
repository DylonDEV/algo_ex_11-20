let myname = "Dylon Matheus";
let myold = 26;

document.getElementById("ex11").innerHTML = "Meu nome é " + myname + " e eu tenho " + myold + " anos.";
console.log("nome", myname);
console.log("idade", myold);

let frase = `Aplicando JS`;
document.getElementById("ex12").innerHTML = frase;
console.log("frase", frase);

let linha1 = "Aprendendo Algoritmo";
let linha2 = "e Fazendo muito Exercício";
let linha3 = "Primeiro fazendo exercício em 'JavaScript'";
document.getElementById("ex13").innerHTML = linha1 + "<br>" + linha2 + "<br>" + linha3;
console.log("linha1", linha1);
console.log("linha2", linha2);
console.log("linha3", linha3);

let num1 = parseInt(prompt("Digite um número:"));
let num2 = parseInt(prompt("Digite outro número:"));
document.getElementById("ex14").innerHTML = "A soma dos números é: " + (num1 + num2);
console.log("num1", num1);
console.log("num2", num2);

let soma = 0;
let numeros = []
for (let i = 0; i < 5; i++) {
    let numero = parseInt(prompt(`Digite o ${i+1}º número:`));
    numeros.push(numero);
    soma += numero;
}
console.log("Números digitados:", numeros);
document.getElementById("ex15").innerHTML = "A soma dos números é: " + soma;

let num01 = parseInt(prompt("Digite o primeiro número:"));
let num02 = parseInt(prompt("Digite o segundo número:"));

let soma2 = num01 + num02;
let subtracao = num01 - num02;
let multiplicacao = num01 * num02;
let divisao = num01 / num02;
console.log(`Os números digitados foram ${num01} e ${num02}.`);
console.log(`A soma dos números ${num01} e ${num02} é ${soma2}.`);
console.log(`A subtração dos números ${num01} e ${num02} é ${subtracao}.`);
console.log(`A multiplicação dos números ${num01} e ${num02} é ${multiplicacao}.`);
console.log(`A divisão dos números ${num01} e ${num02} é ${divisao}.`);
document.getElementById("ex16").innerHTML = `A soma dos números ${num01} e ${num02} é ${soma2}.`;

let numero = parseInt(prompt("Digite um número inteiro:"));
let antecessor = numero - 1;
let sucessor = numero + 1;
document.getElementById("ex17").innerHTML = `O antecessor de ${numero} é ${antecessor} e o sucessor é ${sucessor}.`;

let lado = parseFloat(prompt("Digite o lado do quadrado:"))
let area = lado * lado;
let perimetro = 2 * lado;
console.log(`Área do quadrado: ${area}`);
console.log(`Perímetro do quadrado: ${perimetro}`);
document.getElementById("ex18").innerHTML = `Área do quadrado: ${area} <br> Perímetro do quadrado: ${perimetro}`;

let base = parseFloat(prompt("Digite a base do retangulo"))
let altura = parseFloat(prompt("Digite a altura do retangulo"))
let area2 = base * altura
let perimetro2 = 2 * (base + altura)
console.log(`Área do retângulo: ${area2}`);
console.log(`Perímetro do retângulo: ${perimetro2}`);
document.getElementById("ex19").innerHTML = `Área do retângulo: ${area2} <br> Perímetro do retângulo: ${perimetro2}`;

let convidados = parseInt(prompt("Quantos amigos voce vai convidar:"));
let presentes = convidados * 2;
console.log(`Quantidade de convidados: ${convidados}`);
console.log(`Quantidade de presentes: ${presentes}`);
document.getElementById("ex20").innerHTML = `Quantidade de convidados: ${convidados} <br> Quantidade de presentes: ${presentes}`;