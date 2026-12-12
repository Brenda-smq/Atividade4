// Exercício 5- botão de contato

//1. Pegando o botão e o parágrafo pelo id
const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

//2. Quando clicar no botão, essa função roda
botaoContato.addEventListener("click", function () {
    //textContent é o texto que fica dentro do elemento
    botaoContato.textContent = "Contato exibido";
    paragrafoContato.textContent = "brmqueiroz@gmail.com";
});

