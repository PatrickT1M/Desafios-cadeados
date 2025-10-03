document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos do DOM
    const cadeados = document.querySelectorAll('.cadeado');
    const modal = document.getElementById('modal-senha');
    const fecharBtn = document.querySelector('.fechar');
    const verificarBtn = document.getElementById('btn-verificar');
    const inputSenha = document.getElementById('input-senha');
    const statusMensagem = document.getElementById('mensagem-status');
    const dicaTexto = document.getElementById('dica-texto'); 
    const telaComemoracao = document.getElementById('tela-comemoracao');
    
    // NOVO: Elementos do Cronômetro
    const cronometroDisplay = document.getElementById('cronometro'); 
    const tempoFinalDisplay = document.getElementById('tempo-final'); 
    
    let cadeadoAtual = null; 

    // VARIÁVEIS DO CRONÔMETRO
    let tempoEmSegundos = 0;
    let intervaloCronometro = null;

    // --- FUNÇÕES DO CRONÔMETRO ---
    
    // Converte segundos para o formato MM:SS
    function formatarTempo(totalSegundos) {
        const minutos = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
        const segundos = String(totalSegundos % 60).padStart(2, '0');
        return `${minutos}:${segundos}`;
    }

    // Inicia e atualiza o cronômetro a cada segundo
    function iniciarCronometro() {
        intervaloCronometro = setInterval(() => {
            tempoEmSegundos++;
            cronometroDisplay.textContent = `Tempo: ${formatarTempo(tempoEmSegundos)}`;
        }, 1000);
    }
    
    // --- FUNÇÃO DE VITÓRIA (COM PARADA DO CRONÔMETRO) ---

    function checarVitoria() {
        // Seleciona *todos* os cadeados que AINDA têm a classe 'fechado'
        const cadeadosFechados = document.querySelectorAll('.cadeado.fechado');
        
        if (cadeadosFechados.length === 0) {
            // 1. PARA O CRONÔMETRO
            clearInterval(intervaloCronometro);
            
            // 2. EXIBE O TEMPO FINAL na tela de comemoração
            tempoFinalDisplay.textContent = `Seu tempo: ${formatarTempo(tempoEmSegundos)}`;
            
            // 3. MOSTRA A TELA DE COMEMORAÇÃO
            telaComemoracao.style.display = 'flex';
        }
    }

    // --- LÓGICA DO JOGO ---

    // 2. Evento para abrir o modal ao clicar no cadeado
    cadeados.forEach(cadeado => {
        cadeado.addEventListener('click', function() {
            if (this.classList.contains('fechado')) {
                cadeadoAtual = this; 
                inputSenha.value = ''; 
                statusMensagem.textContent = ''; 
                
                const dica = cadeadoAtual.getAttribute('data-dica');
                dicaTexto.textContent = `Dica: ${dica}`; 
                
                modal.style.display = 'flex';
                inputSenha.focus();
            }
        });
    });

    // 3. Função principal de verificação de Senha
    function verificarSenha() {
        if (!cadeadoAtual) return; 

        const senhaDigitada = inputSenha.value;
        const senhaCorreta = cadeadoAtual.getAttribute('data-senha');

        if (senhaDigitada.toLowerCase() === senhaCorreta.toLowerCase()) { 
            // Senha CORRETA:
            // Usando o caminho completo do seu projeto
            cadeadoAtual.src = 'assets/src/images/cadeado_aberto-sem-fundo.png'; 
            cadeadoAtual.classList.remove('fechado');
            cadeadoAtual.classList.add('aberto');
            cadeadoAtual.alt = 'Cadeado Aberto';

            statusMensagem.textContent = 'Acesso Liberado!';
            statusMensagem.style.color = 'green';

            setTimeout(() => {
                modal.style.display = 'none';
                cadeadoAtual = null;
                
                checarVitoria(); 
            }, 800);

        } else {
            // Senha INCORRETA:
            statusMensagem.textContent = 'Senha Inválida! Tente Novamente.';
            statusMensagem.style.color = 'red';
            inputSenha.value = ''; 
            inputSenha.focus();
        }
    }
    
    // 4. Eventos de controle
    fecharBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        cadeadoAtual = null;
    });

    verificarBtn.addEventListener('click', verificarSenha);

    inputSenha.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            verificarSenha();
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            cadeadoAtual = null;
        }
    });
    
    // 5. INICIA O CRONÔMETRO
    iniciarCronometro();
});