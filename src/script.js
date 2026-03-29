let jogador = null;
let jogadorSelecionado = document.getElementById("jogador-selecionado");
let vencedorSelecionado = document.getElementById("vencedor-selecionado");
let quadrado = document.getElementsByClassName("quadrado");

// Estado do jogo
let vencedor = null;

// Combinações vencedoras
const combinacoesVencedoras = [
    [1, 2, 3], [4, 5, 6], [7, 8, 9], // Linhas
    [1, 4, 7], [2, 5, 8], [3, 6, 9], // Colunas
    [1, 5, 9], [3, 5, 7]              // Diagonais
];

// Mecânica do jogo

function mudarJogador(valor) {
    jogador = valor;
    jogadorSelecionado.innerHTML = jogador;
}

mudarJogador("X");

function escolherQuadrado(id) {
    // Impede cliques se já tem vencedor
    if (vencedor) return;
    
    let quadrado = document.getElementById(id);
    
    // Impede sobrescrever quadrado já preenchido
    if (quadrado.innerHTML !== "-") return;

    quadrado.innerHTML = jogador;

    // Verifica se há vencedor
    verificarVencedor();

    if (!vencedor) {
        if (jogador === "X") {
            jogador = "O";
        } else {
            jogador = "X";
        }
        mudarJogador(jogador);
    }
}

function verificarVencedor() {
    for (let combinacao of combinacoesVencedoras) {
        let [a, b, c] = combinacao;
        let quadradoA = document.getElementById(a).innerHTML;
        let quadradoB = document.getElementById(b).innerHTML;
        let quadradoC = document.getElementById(c).innerHTML;

        // Se todos têm o mesmo valor e não são vazios
        if (quadradoA !== "-" && quadradoA === quadradoB && quadradoB === quadradoC) {
            vencedor = quadradoA;
            marcarVencedor(combinacao);
            mostrarVencedor(vencedor);
            return;
        }
    }
}

function marcarVencedor(combinacao) {
    for (let id of combinacao) {
        let quad = document.getElementById(id);
        quad.style.backgroundColor = "#00aa00"; // Verde
        quad.style.color = "#fff";               // Branco
    }
}

function mostrarVencedor(valor) {
    vencedorSelecionado.innerHTML = valor;
}

// Mecânica para reiniciar o jogo
document.querySelector(".reiniciar").addEventListener("click", function() {
    vencedor = null;
    jogador = null;
    mudarJogador("X");
    vencedorSelecionado.innerHTML = "";
    
    for (let i = 1; i <= 9; i++) {
        let quad = document.getElementById(i);
        quad.innerHTML = "-";
        quad.style.backgroundColor = "#0a015f";
        quad.style.color = "#fff";
    }
});

function checaSequencial(quadrado1, quadrado2, quadrado3) {
    eIgual = false;

    if (quadrado1.innerHTML !== "-" && quadrado1.innerHTML === quadrado2.innerHTML && quadrado2.innerHTML === quadrado3.innerHTML) {
        eIgual = true;
    }

    return eIgual;
}

function mudarCorQuadrado(quadrado1, quadrado2, quadrado3) {
    quadrado1.style.background = "#0f0";
    quadrado2.style.background = "#0f0";
    quadrado3.style.background = "#0f0";
}

function checaVencedor() {
    let quadrado1 = document.getElementById(1);
    let quadrado2 = document.getElementById(2);
    let quadrado3 = document.getElementById(3);
    let quadrado4 = document.getElementById(4);
    let quadrado5 = document.getElementById(5);
    let quadrado6 = document.getElementById(6);
    let quadrado7 = document.getElementById(7);
    let quadrado8 = document.getElementById(8);
    let quadrado9 = document.getElementById(9);

    if (checaSequencial(quadrado1, quadrado2, quadrado3)) {
        mudarCorQuadrado(quadrado1, quadrado2, quadrado3);
        mudarVencedor(quadrado1);
        return;
    }

}
