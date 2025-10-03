document.addEventListener('DOMContentLoaded', () => {
    const cadeados = document.querySelectorAll('.cadeado');
    const modal = document.getElementById('modal-senha');
    const fecharBtn = document.querySelector('.fechar');
    const verificarBtn = document.getElementById('btn-verificar');
    const inputSenha = document.getElementById('input-senha');
    const statusMensagem = document.getElementById('mensagem-status');
    const dicaTexto = document.getElementById('dica-texto'); 

    let cadeadoAtual = null; 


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


    function verificarSenha() {
        if (!cadeadoAtual) return; 

        const senhaDigitada = inputSenha.value;
        const senhaCorreta = cadeadoAtual.getAttribute('data-senha');

        if (senhaDigitada.toLowerCase() === senhaCorreta.toLowerCase()) {
            cadeadoAtual.src = 'assets/src/images/cadeado_aberto-sem-fundo.png'; 
            cadeadoAtual.classList.remove('fechado');
            cadeadoAtual.classList.add('aberto');
            cadeadoAtual.alt = 'Cadeado Aberto';

            statusMensagem.textContent = 'Acesso Liberado!';
            statusMensagem.style.color = 'green';

            setTimeout(() => {
                modal.style.display = 'none';
                cadeadoAtual = null;
            }, 800);

        } else {
            statusMensagem.textContent = 'Senha Inválida! Tente Novamente.';
            statusMensagem.style.color = 'red';
            inputSenha.value = ''; 
            inputSenha.focus();
        }
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            cadeadoAtual = null;
        }
    });
});