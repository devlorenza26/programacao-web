const btnIniciar = document.getElementById("btn-iniciar");
const tabuleiroDiv = document.getElementById("tabuleiro");
const inputLinhas = document.getElementById("linhas");
const inputColunas = document.getElementById("colunas");
const inputBombas = document.getElementById("bombas");
const inputNome = document.getElementById("nome");
const selectModo = document.getElementById("modo");
const spanCronometro = document.getElementById("cronometro");

let segundos = 0;
let minutos = 0;
let intervaloTempo = null;
let jogoAtivo = false;

// Função para iniciar e contar o tempo
function iniciarCronometro() {
    segundos = 0;
    minutos = 0;
    spanCronometro.textContent = "00:00";
    clearInterval(intervaloTempo); // Limpa qualquer tempo anterior

    intervaloTempo = setInterval(function() {
        segundos++;
        if (segundos === 60) {
            segundos = 0;
            minutos++;
        }
        // Formatar para ficar sempre com dois dígitos (ex: 01:05)
        let minStr = minutos < 10 ? "0" + minutos : minutos;
        let segStr = segundos < 10 ? "0" + segundos : segundos;
        spanCronometro.textContent = `${minStr}:${segStr}`;
    }, 1000);
}

// Função para parar o cronómetro
function pararCronometro() {
    clearInterval(intervaloTempo);
}

// Função para adicionar a partida na tabela do histórico lá em baixo
function adicionarAoHistorico(resultado) {
    const tbody = document.querySelector("tbody");

    // Se for a primeira partida, remove a mensagem de "Nenhuma partida registrada"
    if (tbody.innerHTML.includes("Nenhuma partida registrada ainda")) {
        tbody.innerHTML = "";
    }

    const nomeJogador = inputNome.value.trim() !== "" ? inputNome.value : "Anônimo";
    const gridTamanho = `${inputLinhas.value}x${inputColunas.value}`;
    const numBombas = inputBombas.value;
    const modoJogo = selectModo.value;
    const tempoAtual = spanCronometro.textContent;
    const dataHoraAtual = new Date().toLocaleString();

    // Criar uma nova linha (tr) para a tabela
    const novaLinha = document.createElement("tr");
    novaLinha.innerHTML = `
        <td>${nomeJogador}</td>
        <td>${gridTamanho}</td>
        <td>${numBombas}</td>
        <td>${modoJogo}</td>
        <td>${tempoAtual}</td>
        <td>${resultado}</td>
        <td>${dataHoraAtual}</td>
    `;

    // Adicionar a linha dentro do corpo da tabela
    tbody.appendChild(novaLinha);
}

// Quando clicar em "Iniciar Jogo"
btnIniciar.addEventListener("click", function() {
    const linhas = parseInt(inputLinhas.value);
    const colunas = parseInt(inputColunas.value);
    const totalBombas = parseInt(inputBombas.value);

    if (totalBombas >= linhas * colunas) {
        alert("Número de bombas superior ou igual ao total de células!");
        return;
    }

    jogoAtivo = true;
    iniciarCronometro(); // Dispara o relógio!

    tabuleiroDiv.innerHTML = "";
    tabuleiroDiv.style.display = "grid";
    tabuleiroDiv.style.gridTemplateColumns = `repeat(${colunas}, 40px)`;
    tabuleiroDiv.style.gap = "4px";

    const totalCelulas = linhas * colunas;
    let gridDados = Array(totalCelulas).fill(0);

    let bombasColocadas = 0;
    while (bombasColocadas < totalBombas) {
        let posicaoAleatoria = Math.floor(Math.random() * totalCelulas);
        if (gridDados[posicaoAleatoria] !== 'B') {
            gridDados[posicaoAleatoria] = 'B';
            bombasColocadas++;
        }
    }

    for (let i = 0; i < totalCelulas; i++) {
        const celula = document.createElement("button");
        celula.textContent = "";
        celula.style.height = "40px";
        celula.style.fontSize = "16px";
        celula.style.cursor = "pointer";

        let temBomba = (gridDados[i] === 'B');

        celula.addEventListener("click", function() {
            if (!jogoAtivo) return; // Se o jogo já acabou, não faz nada

            if (temBomba) {
                celula.style.backgroundColor = "red";
                celula.textContent = "💣";
                jogoAtivo = false;
                pararCronometro(); // Para o relógio
                adicionarAoHistorico("Derrota ❌"); // Regista a derrota no histórico
                alert("Game Over! Acertaste numa bomba.");
            } else {
                celula.style.backgroundColor = "#ddd";
                celula.textContent = "0";
                celula.disabled = true;
                
                // (Opcional básico) Podes adicionar lógica de vitória aqui se quiseres depois!
            }
        });

        tabuleiroDiv.appendChild(celula);
    }
});
