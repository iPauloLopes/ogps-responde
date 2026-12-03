const textResponsavelOuvid = 
`Ouvidoria do Ministério da Previdência Social`;

function initResponsavelOuvidBtn() {
    const header = document.querySelector('.text-header');
    const form = document.querySelector('#form');

    if (!header) return; //removes console error

    const btn = document.createElement('button');
    btn.classList.add ('secondary-btn');
    btn.type = 'button';
    btn.disabled = true;
    btn.textContent = 'Copiar Responsável';

    form.addEventListener('submit', () => {
        btn.disabled = false;
    });

    btn.onclick = () => {
        navigator.clipboard.writeText(textResponsavelOuvid);
        window.initNotificationToast();
        btn.disabled = true;
    };

    header.appendChild(btn);
}

window.initResponsavelOuvidBtn = initResponsavelOuvidBtn;

initResponsavelOuvidBtn();