let numerosSorteados = [];
let limite =  100;
let senhaSecreta = gerarNumero();
let tentativas = 1;
let: mensagemLimite = `escolha um número entre 1 e ${limite}.`;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function exibirMensagemInicial(){
    exibirTextoNaTela('h1', "Adivinhe a senha secreta.");
    exibirTextoNaTela('p', mensagemLimite);
}
    exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == senhaSecreta) {
        exibirTextoNaTela('h1', 'Parabéns, você ACERTOU!!');
        let palavraSingular = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou a senha com ${tentativas} ${palavraSingular}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled')
    } else {
        let mensagemMaior = `A senha é MAIOR, tentativa: ${tentativas}`;
        let mensagemMenor = `A senha é MENOR, tentativa: ${tentativas}`;
        if (chute > senhaSecreta) {
            exibirTextoNaTela('h1', 'Quase lá, continue tentando');
            exibirTextoNaTela('p', mensagemMenor);
        }
        else {
            exibirTextoNaTela('h1', 'Quase lá, continue tentando');
            exibirTextoNaTela('p', mensagemMaior);
        }
        tentativas++
        limparCampo()
    }

}

function gerarNumero() {
    let senhaEscolhida = parseInt(Math.random() * limite + 1);
    let quantidadeLista = numerosSorteados.length;
    if(quantidadeLista == limite) {
        numerosSorteados = [];
    }
    if (numerosSorteados.includes(senhaEscolhida)){
        return gerarNumero();
    } else {
        numerosSorteados.push(senhaEscolhida);
        console.log(numerosSorteados);
        return senhaEscolhida;
    }
}
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = "";
}

function reiniciarJogo(){
    senhaSecreta = gerarNumero();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}