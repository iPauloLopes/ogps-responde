const textProvidenciasOuvid = 
`A presente manifestação envolve dados pessoais de terceiros, sem a devida comprovação de representação legal, como procuração, curatela ou tutela.

Dessa forma, para dar continuidade ao atendimento, é necessário o registro de nova manifestação com o mesmo teor, acompanhada da documentação comprobatória.`;

function initProvidenciasOuvidBtn() {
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
        navigator.clipboard.writeText(textProvidenciasOuvid);
        window.initNotificationToast();
        btn.disabled = true;
    };

    header.appendChild(btn);
}

window.initProvidenciasOuvidBtn = initProvidenciasOuvidBtn;

initProvidenciasOuvidBtn();