const textEncaminhamentoCidadao = 
`Prezado(a) Cidadão(ã),

Informamos que sua manifestação foi encaminhada para a ouvidoria responsável pelas providências requeridas.

Caso seja de seu interesse, poderá acompanhar a manifestação por meio do número de protocolo (NUP) já gerado no Fala.Br e enviado para seu e-mail.

Agradecemos seu contato, e colocamo-nos à disposição.

Atenciosamente,

Ouvidoria

Ministério da Previdência Social`;

function initEncaminhamentoCidadaoBtn() {
    const header = document.querySelector('.text-header');
    const form = document.querySelector('#form');

    if (!header) return; //removes console error

    const btn = document.createElement('button');
    btn.classList.add ('secondary-btn');
    btn.type = 'button';
    btn.disabled = true;
    btn.textContent = 'Copiar Texto p/ Cidadão';

    form.addEventListener('submit', () => {
        btn.disabled = false;
    });

    btn.onclick = () => {
        navigator.clipboard.writeText(textEncaminhamentoCidadao);
        window.initNotificationToast();
        btn.disabled = true;
    };

    header.appendChild(btn);
}

window.initEncaminhamentoCidadaoBtn = initEncaminhamentoCidadaoBtn;

initEncaminhamentoCidadaoBtn();