const flashcards = [
	{
		question: "O que é JavaScript?",
		answer: "JavaScript é uma linguagem de programação interpretada e orientada a objetos, usada principalmente para adicionar interatividade e dinamismo a páginas web."
	},
	{
		question: "O que são funções de callback em JavaScript?",
		answer: "São funções passadas como argumento para outra função, que serão executadas após um determinado evento ou operação."
	},
	{
		question: "O que é o this em JavaScript?",
		answer: "this se refere ao contexto de execução atual. Seu valor varia dependendo de como a função é chamada."
	},
	{
		question: "O que é hoisting em JavaScript?",
		answer: 'Hoisting é o comportamento em que declarações de variáveis e funções são "movidas" para o topo do escopo durante a fase de compilação. Isso faz com que seja possível usar uma função antes de sua definição no código.'
	},
	{
		question: "O que são tipos primitivos em JavaScript?",
		answer: "Os tipos primitivos em JavaScript são: String, Number, Boolean, Null, Undefined, BigInt e Symbol. Eles representam valores imutáveis e não são objetos."
	},
];

//  EMBARALHAR  
function shuffleCards(array) {
    const shuffled = array.sort(() => (Math.random() > 0.5 ? 1 : -1));
    return shuffled;
}

const cartas = shuffleCards(flashcards); // embaralha uma vez só

// VARIÁVEIS 
let cartaAtual = 0; // começa na primeira carta (índice 0)

// Pegando os lugares do HTML
const container = document.getElementById("card-container");
const botaoProximo = document.getElementById("avanca");
const contador = document.getElementById("contador");

// FUNÇÃO QUE CRIA UMA CARTA 
function createCard(card) {
    
    const cardElement = document.createElement("div");
    cardElement.className = "card"; 

    // Frente do cartão (pergunta)
    const frente = document.createElement("div");
    frente.className = "frente";
    frente.textContent = card.question;

    // Verso do cartão (resposta)
    const verso = document.createElement("div");
    verso.className = "verso";
    verso.textContent = card.answer;

    // Coloca frente e verso dentro do cartão
    cardElement.appendChild(frente);
    cardElement.appendChild(verso);

    // Quando clicar no cartão, ele vira
    cardElement.addEventListener("click", function() {
        cardElement.classList.toggle("virada");
    });

    return cardElement;
}

// MOSTRAR A CARTA ATUAL NA TELA 
function renderCard() {
    container.innerHTML = ""; // limpa o que tinha antes

    const cardAtualObj = cartas[cartaAtual];
    const novaCarta = createCard(cardAtualObj);

    container.appendChild(novaCarta);

    // Atualiza o contador tipo "Carta 3 de 5"
    contador.textContent = `Carta ${cartaAtual + 1} de ${cartas.length}`;
}

//  BOTÃO PRÓXIMO
botaoProximo.addEventListener("click", function() {
    cartaAtual = cartaAtual + 1;

    // Se acabou as cartas, volta pro começo
    if (cartaAtual >= cartas.length) {
        cartaAtual = 0;
    }

    renderCard(); // mostra a próxima carta (sem estar virada)
});

//  QUANDO ABRIR A PÁGINA
renderCard(); // mostra a primeira carta logo de cara