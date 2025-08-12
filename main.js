const n1 = document.getElementById('n1');
const n2 = document.getElementById('n2');
const form = document.getElementById('formulario');

let numero1 = 0;
let numero2 = 0;

function calNum(n10, n20) {
    if (n10 > n20) {
        return true
    } else if (n10 == n20) {
        return true
    }   else {
        return false
    }
}

form.addEventListener('submit', function(e){
    e.preventDefault();
    const mensagemSucesso = 'Que legal você conseguiu vencer o jogo! :)'
    const mensagemFracasso = 'Que triste, você não venceu! :('
    const containerMensagem = document.querySelector('#frase');

    if (calNum(parseInt(n1.value), parseInt(n2.value)) === false) {
        containerMensagem.innerHTML = mensagemSucesso;
        containerMensagem.style.backgroundColor = 'green';

        n1.value = '';
        n2.value = '';
    } else {
        containerMensagem.innerHTML = mensagemFracasso;
        containerMensagem.style.backgroundColor = 'red';

        n1.value = '';
        n2.value = '';
    }
})
