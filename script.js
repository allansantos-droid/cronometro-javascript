
// Seleção dos elementos do HTML

const visor = document.getElementById("tempo");
const botaoIniciar = document.getElementById("iniciar");
const botaoPausar = document.getElementById("pausar");
const botaoReiniciar = document.getElementById("reiniciar");
const botaoRegistrar = document.getElementById("registrar");
const listaVoltas = document.getElementById("lista-voltas");


// Variáveis de controle do cronômetro

let tempoInicial = 0;
let tempoDecorrido = 0;
let executando = false;
let animacao = null;


// Formatação do tempo

function formatarTempo(tempo) {

    const milissegundos = Math.floor(tempo % 1000);

    const segundos = Math.floor(tempo / 1000) % 60;

    const minutos = Math.floor(tempo / 60000) % 60;

    const horas = Math.floor(tempo / 3600000);

    return (
        String(horas).padStart(2, "0") + ":" +
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0") + "." +
        String(milissegundos).padStart(3, "0")
    );
}


// Atualização do visor

function atualizarCronometro() {

    if (!executando) {
        return;
    }

    const tempoAtual =
        tempoDecorrido + performance.now() - tempoInicial;

    visor.textContent = formatarTempo(tempoAtual);

    animacao = requestAnimationFrame(atualizarCronometro);
}


// Controle dos botões

function atualizarBotoes() {

    botaoIniciar.disabled = executando;

    botaoPausar.disabled = !executando;

    botaoRegistrar.disabled = !executando;

    botaoIniciar.textContent =
        tempoDecorrido > 0 ? "Continuar" : "Iniciar";
}


// Iniciar ou continuar o cronômetro

function iniciarCronometro() {

    if (executando) {
        return;
    }

    tempoInicial = performance.now();

    executando = true;

    atualizarBotoes();

    atualizarCronometro();
}


// Pausar o cronômetro

function pausarCronometro() {

    if (!executando) {
        return;
    }

    tempoDecorrido += performance.now() - tempoInicial;

    executando = false;

    cancelAnimationFrame(animacao);

    visor.textContent = formatarTempo(tempoDecorrido);

    atualizarBotoes();
}


// Reiniciar o cronômetro

function reiniciarCronometro() {

    executando = false;

    cancelAnimationFrame(animacao);

    tempoInicial = 0;

    tempoDecorrido = 0;

    visor.textContent = formatarTempo(0);

    atualizarBotoes();
}


// Eventos dos botões

botaoIniciar.addEventListener("click", iniciarCronometro);

botaoPausar.addEventListener("click", pausarCronometro);

botaoReiniciar.addEventListener("click", reiniciarCronometro);


// Configuração inicial

visor.textContent = formatarTempo(0);

atualizarBotoes();
