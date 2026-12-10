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
        pageUrl === 'pages/resposta-conclusiva/rc007.html'||
        pageUrl === 'pages/resposta-conclusiva/rc008.html'||
        pageUrl === 'pages/resposta-conclusiva/rc021.html'||
        pageUrl === 'pages/resposta-conclusiva/rc022.html'||
        pageUrl === 'pages/resposta-conclusiva/rc023.html'
    ){
        window.initProvidenciasCrpsBtn();
        window.initResponsavelCrpsBtn();
    }
    if (
        pageUrl === 'pages/resposta-intermediaria/ri001.html'
    ){
        window.initResponsavelCrpsBtn();
    }
    if (
        pageUrl === 'pages/resposta-conclusiva/rc009.html'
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

    const activePageUrl = document.querySelectorAll('.active').forEach(activeLink => activeLink.classList.remove('active'));
    pageUrl.classList.add('active');

    loadPage(pageUrl.dataset.page);
}

document.addEventListener('DOMContentLoaded', () => {
    loadPage('pages/home.html');
});