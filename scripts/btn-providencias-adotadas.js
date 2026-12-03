const textProvidencias = 
`A manifestação foi encaminhada ao Conselho de Recursos da Previdência Social (CRPS) para avaliação das informações apresentadas e adoção das providências cabíveis.

Prazo de resposta à Ouvidoria: até 05 dias antes do prazo final, conforme normativo vigente.`;

function initProvidenciasBtn() {
    const header = document.querySelector('.text-header');
    const form = document.querySelector('#form');

    if (!header) return; //removes console error

    const btn = document.createElement('button');
    btn.classList.add ('secondary-btn');
    btn.type = 'button';
    btn.disabled = true;
    btn.textContent = 'Copiar Providências';

    form.addEventListener('submit', () => {
        btn.disabled = false;
    });

    btn.onclick = () => {
        navigator.clipboard.writeText(textProvidencias);
        window.initNotificationToast();
        btn.disabled = true;
    };

    header.appendChild(btn);
}

window.initProvidenciasBtn = initProvidenciasBtn;

initProvidenciasBtn();