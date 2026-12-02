const text = 'A manifestação foi encaminhada a #area para avaliação das informações apresentadas e adoção das providências cabíveis. Prazo de resposta à Ouvidoria: até 05 dias antes do prazo final, conforme normativo vigente.';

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
        const formData = Object.fromEntries(new FormData(form));
        const editedText = text.replace(/#(\w+)/g, (match, key) => formData[key] || match);
        console.log(editedText)
        btn.dataset.editedText = editedText;
        btn.disabled = false;
    }, true); //make this listener execute in capture phase

    btn.onclick = () => {
        const editedText = btn.dataset.editedText
        navigator.clipboard.writeText(editedText);
        window.initNotificationToast();
        btn.disabled = true;
    };

    header.appendChild(btn);
}

window.initProvidenciasBtn = initProvidenciasBtn;

initProvidenciasBtn();