const contentContainer = document.getElementById('content-container');

async function loadPage(pageUrl) {
    const response = await fetch(pageUrl);
    const html = await response.text();
    contentContainer.innerHTML = html;
    importPageScripts(pageUrl);
}

function importPageScripts(pageUrl) {
    window.initCopyText();
    window.initCrpsList();
    if (
        pageUrl === 'pages/resposta-conclusiva/007-julgamento-marcado.html'||
        pageUrl === 'pages/resposta-conclusiva/008-aguardando-acordao.html'||
        pageUrl === 'pages/resposta-conclusiva/021-juntada-documentos.html'||
        pageUrl === 'pages/resposta-conclusiva/022-prioridade-tramitacao.html'
    ){
        window.initProvidenciasCrpsBtn();
        window.initResponsavelCrpsBtn();
    }
    if (
        pageUrl === 'pages/resposta-intermediaria/001-julgado-e-encaminhado.html'
    ){
        window.initResponsavelCrpsBtn();
    }
    if (
        pageUrl === 'pages/resposta-conclusiva/009-representante-legal.html'
    ) {
        window.initProvidenciasOuvidBtn();
        window.initResponsavelOuvidBtn();
    }
    if (
        pageUrl.startsWith('pages/encaminhamento/')
    ){
        window.initEncaminhamentoCidadaoBtn();
    }
}

document.getElementById('sidebar-container').addEventListener('click', handlePageClick);

function handlePageClick(event) {
    const pageUrl = event.target.closest('a[data-page]');
    if (!pageUrl) return; //remove console error
    loadPage(pageUrl.dataset.page);
}