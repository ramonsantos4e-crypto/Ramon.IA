// 1. CARREGAMENTO AUTOMÁTICO DA CAPA
window.onload = () => {
    carregarTarefas(); // Puxa o que está salvo
    setTimeout(() => {
        document.getElementById('capa').style.transition = '2s';
        document.getElementById('capa').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('capa').style.display = 'none';
            document.getElementById('conteudo-principal').style.display = 'block';
        }, 1000);
    }, 4000); // 4 segundos de logo
};

// 2. MODO CONSELHOS (Personalidade: Sincero e Teimoso)
function pedirConselho() {
    const p = document.getElementById('pergunta-conselho').value;
    const r = document.getElementById('resposta-conselho');
    
    if(!p) {
        r.innerText = "Vai me perguntar nada não? Tô com cara de vidente?";
        return;
    }

    const frases = [
        "A real? Se tá difícil é porque tu tá complicando. Faz o básico!",
        "Eu tentaria de novo. Sou teimoso e a teimosia às vezes vence a burrice.",
        "Para de moscagem e foca no que importa. Vai dar bom, confia!",
        "Se um amigo fizesse isso, eu dava um puxão de orelha. Faz direito, cara.",
        "Linguagem simples: vai lá e resolve. Se der errado, a gente xinga junto depois.",
        "Não adianta nada eu te dar o conselho se tu vai fazer o contrário. Faz o que tu quer logo!"
    ];
    
    r.innerText = "RAMON DIZ: " + frases[Math.floor(Math.random() * frases.length)];
}

// 3. LISTA DE TAREFAS (Com salvamento automático)
function adicionarTarefa() {
    const input = document.getElementById('nova-tarefa');
    if(input.value.trim() === "") return;
    
    const li = document.createElement('li');
    li.innerHTML = `<span>${input.value}</span> <button onclick="removerTarefa(this)" style="width:30px; padding:5px; background:none; color:red; margin:0;">X</button>`;
    document.getElementById('lista-tarefas').appendChild(li);
    input.value = "";
    salvarTarefas();
}

function removerTarefa(botao) {
    botao.parentElement.remove();
    salvarTarefas();
}

function salvarTarefas() {
    const htmlLista = document.getElementById('lista-tarefas').innerHTML;
    localStorage.setItem('tarefasRamon', htmlLista);
}

function carregarTarefas() {
    const salvas = localStorage.getItem('tarefasRamon');
    if(salvas) document.getElementById('lista-tarefas').innerHTML = salvas;
}

// 4. DESPERTADOR
function definirAlarme() {
    const hora = document.getElementById('hora-alarme').value;
    if(!hora) return;
    document.getElementById('aviso-alarme').innerText = "Alarme setado para " + hora + ". Mantenha a aba aberta!";
    
    const checar = setInterval(() => {
        const agora = new Date();
        const atual = agora.getHours().toString().padStart(2, '0') + ":" + agora.getMinutes().toString().padStart(2, '0');
        if (atual === hora) {
            alert("⏰ RAMON AVISA: ACORDA! O tempo voa!");
            clearInterval(checar);
            document.getElementById('aviso-alarme').innerText = "";
        }
    }, 1000);
}
// CÉREBRO IMBATÍVEL DO RAMON (Lógica Minimax)
let quadro = ["", "", "", "", "", "", "", "", ""];
let jogoAtivo = true;

function fazerJogada(i) {
    if (quadro[i] === "" && jogoAtivo) {
        quadro[i] = "X";
        atualizarTabuleiro();
        
        if (verificarVencedor(quadro, "X")) {
            document.getElementById('status-jogo').innerText = "O QUÊ?! Você burlou o sistema!";
            jogoAtivo = false;
        } else if (quadro.includes("")) {
            setTimeout(melhorJogadaRamon, 500);
        } else {
            document.getElementById('status-jogo').innerText = "Empate. Eu já previ isso.";
            jogoAtivo = false;
        }
    }
}

function melhorJogadaRamon() {
    let melhorPontuacao = -Infinity;
    let jogada;
    for (let i = 0; i < 9; i++) {
        if (quadro[i] === "") {
            quadro[i] = "O";
            let pontuacao = minimax(quadro, 0, false);
            quadro[i] = "";
            if (pontuacao > melhorPontuacao) {
                melhorPontuacao = pontuacao;
                jogada = i;
            }
        }
    }
    quadro[jogada] = "O";
    atualizarTabuleiro();
    
    if (verificarVencedor(quadro, "O")) {
        document.getElementById('status-jogo').innerText = "GANHEI! Sou um algoritmo perfeito.";
        jogoAtivo = false;
    }
}

function minimax(tabuleiro, profundidade, ehMaximizando) {
    if (verificarVencedor(tabuleiro, "O")) return 10;
    if (verificarVencedor(tabuleiro, "X")) return -10;
    if (!tabuleiro.includes("")) return 0;

    if (ehMaximizando) {
        let melhorPontuacao = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (tabuleiro[i] === "") {
                tabuleiro[i] = "O";
                let pontuacao = minimax(tabuleiro, profundidade + 1, false);
                tabuleiro[i] = "";
                melhorPontuacao = Math.max(pontuacao, melhorPontuacao);
            }
        }
        return melhorPontuacao;
    } else {
        let melhorPontuacao = Infinity;
        for (let i = 0; i < 9; i++) {
            if (tabuleiro[i] === "") {
                tabuleiro[i] = "X";
                let pontuacao = minimax(tabuleiro, profundidade + 1, true);
                tabuleiro[i] = "";
                melhorPontuacao = Math.min(pontuacao, melhorPontuacao);
            }
        }
        return melhorPontuacao;
    }
}

function verificarVencedor(tab, jogador) {
    const vit = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
    return vit.some(c => c.every(i => tab[i] === jogador));
}

function atualizarTabuleiro() {
    const celulas = document.getElementsByClassName('celula');
    for (let i = 0; i < 9; i++) {
        celulas[i].innerText = quadro[i];
        if (quadro[i] === "O") celulas[i].style.color = "red";
    }
}

function resetarJogo() {
    quadro = ["", "", "", "", "", "", "", "", ""];
    jogoAtivo = true;
    document.getElementById('status-jogo').innerText = "";
    const celulas = document.getElementsByClassName('celula');
    for (let c of celulas) { 
        c.innerText = ""; 
        c.style.color = "white"; 
    }
}