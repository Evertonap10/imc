// let cliente = 'João'

// const vendedora = 'Joana'

// console.log('O cliente é ${cliente} e o vendedor é ${vendedora}')

// cliente = 'João'
// vendedora = 'Maria'

// console.log ('o cliente é ${cliente} e o vendedor é $ { vendedora}')

//  const venda ={
//     cliente: 'João'

//     vendedor: 'Joana'
//  }

//     venda.cliente= 'josé'

//     venda.valor - 12000

//     venda.produto = 'Iphone 17 Pro Max'

//     console.produto = ' Iphone 17 Pro Max'

//     console.log(venda.produto.toUpperCase())
//     console.log(venda.valor.toLocaleString('pt-br',(Style: 'currency', currency:'BR';

/*
criar uma calculadora  de imc , onde o usurario deve preencher seu personalbar, altura e nome.at
Deverá mostrar no console . log apenas o imc do usurario


*/
/*  */

const inputpaciente = {
  nome: document.querySelector("#nome"),
  sobrenome: document.querySelector("#sobrenome"),
  peso: document.querySelector("#peso"),
  altura: document.querySelector("#altura"),
  
};

const dados = {
  nome,
  sobrenome,
  peso,
  altura,
  imc: "",

   
}



// paciente.imc = paciente.peso / paciente.altura ** 2;

// console.log(` o paciente ${nome} tem um IMC de ${imc.toFixed(1)}`);

// if (paciente.imc < 18.5) {
//   console.log(`Paciente abaixo do peso.imc é de ${paciente.imc.toFixed(2)} `);
// } else if (paciente.imc >= 18.5 && paciente.imc <= 24.9) {
//   console.log(`Paciente tem peso normal. imc é de ${paciente.imc.toFixed(2)} `);
// } else if (paciente.imc >= 25 && paciente.imc <= 29.9) {
//   console.log(
//     `Paciente tem Excesso de peso. imc é de ${paciente.imc.toFixed(2)}`
//   );
// } else if (paciente.imc >= 30 && paciente.imc >= 34.9) {
//   console.log(
//     `Paciente tem obesidade classe I. imc é de ${paciente.imc.toFixed(2)}`
//   );
// } else if (paciente.imc >= 35 && paciente.imc <= 39.9) {
//   console.log(
//     `Paciente tem obesidade classe II.imc é de  ${paciente.imc.toFixed(2)}`
//   );
// } else {
//   console.log(
//     `Paciente tem obesidade classe III. imc é de ${paciente.imc.toFixed(2)}`
//   );
// }

//   const título = document.querySelector('h1')

//   const body = document.querySelector('body')

//   console.log(título)

//   título.innerText = 'Curso de Desenvolvimento javascript'

//   const novoParagrafo = document.createElement('h2')

//   novoParagrafo.innerText = 'Novo paragrafo criado no JS'

//   body.append(novoParagrafo)

//   novoParagrafo.style.color = 'red'

//   título.style.color = 'blue'

const body = document.querySelector('body')
const botao = document.querySelector("button");
const form = document.querySelector("form");



function capturardados() {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    

    //Recebe os valores (value) dos input de entrada do formulario
    // e salva debtro de objeto dados (const dados) ver linha 36;


    dados.nome = inputpaciente.nome.value;
    dados.sobrenome = inputpaciente.sobrenome.value;
    dados.peso = Number(inputpaciente.peso.value)
    dados.altura = Number(inputpaciente.altura.value);
    
    //Dispara a função que irá calcular o IMC e envio dentro dela o objeto const dados que contem todos os valores do input digitado.
    

    calculadoraIMC(dados);


  });
}
 // função para calcular o IMC;
 // Ela recebe os valores de cálculo  dentro do parenteses(entradaDados)
 //
function calculadoraIMC(entradadados) {
// Pega o valor da divisão de peso pelo quadrado da altura e salva em dados.imc;
  dados.imc = String(entradadados.peso/ entradadados.altura ** 2);

  console.log(dados.imc);

//Com base no valor de dados.imc, faz a verificação da faixa de peso.
  if (dados.imc < 18.5) {
    inserirResultado("abaixo do peso.",dados.imc);
} else if (dados.imc >= 18.5 && dados.imc < 24.9) {
  inserirResultado("peso normal.",dados.imc);
} else if (dados.imc >= 24.9 && dados.imc < 29.9) {
    inserirResultado("sobrepeso.",dados.imc);
} else if (dados.imc >= 29.9 && dados.imc < 34.9) {
    inserirResultado("obesidade 1.",dados.imc);
} else if (dados.imc >= 34.9 && dados.imc < 39.9) {
    inserirResultado("obesidade 2.", dados.imc);
} else {
    inserirResultado("obesidade 3.",dados.imc);
}

}
function inserirResultado(faixa,resultado){
  const paragrafo = document.querySelector('#paragrafo')

paragrafo.innerText = ""
 paragrafo.innerText = `o paciente ${dados.nome} tem um IMC de; ${resultado} e está com ${faixa}`






}

capturardados();

