// Ativa o Service Worker do PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('PWA Ulinux Ativo com Sucesso!'))
    .catch(err => console.error('Erro no PWA:', err));
}

// --- MOTOR DE INSTALAÇÃO DO PWA (NOVO!) ---
let instaladorPWA;
const btnInstalar = document.getElementById('btnInstalarGamer');

// O navegador avisa que o app está pronto para ser instalado (Android/PC)
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); // Segura o aviso padrão
  instaladorPWA = e;   // Guarda o evento
  if (btnInstalar) {
    btnInstalar.style.display = 'block'; // Mostra o botão secreto de instalação
  }
});

// Clique no botão força a janela de instalação do Android/Chrome a abrir
if (btnInstalar) {
  btnInstalar.addEventListener('click', async () => {
    if (instaladorPWA) {
      instaladorPWA.prompt(); // Abre a janelinha do sistema
      const { outcome } = await instaladorPWA.userChoice;
      if (outcome === 'accepted') {
        btnInstalar.style.display = 'none'; // Esconde se o usuário instalou
      }
    }
  });
}

// Oculta o botão se o app já estiver rodando instalado
window.addEventListener('appinstalled', () => {
  if (btnInstalar) btnInstalar.style.display = 'none';
});
// ------------------------------------------

// Gerador de links com tags de afiliado
function gerarUrlDestino(plataforma, termo, filtro) {
  if (plataforma === 'magalu') {
    var termoLimpo = termo.trim().replace(/\s+/g, '+');
    var urlMagalu = "https://www.magazinevoce.com.br/magazineulinux/busca/" + termoLimpo + "/";
    if (filtro === "menor_preco") urlMagalu += "?ordenacao=pe";
    return urlMagalu;
  } 
  if (plataforma === 'amazon') {
    var termoFormatado = encodeURIComponent(termo.trim());
    var urlAmazon = "https://www.amazon.com.br/s?k=" + termoFormatado + "&tag=ulinux-20";
    if (filtro === "menor_preco") urlAmazon += "&s=price-asc-rank";
    return urlAmazon;
  }
  return "#";
}

// Função para abrir os links
function abrirLink(urlDestino) {
  if (urlDestino && urlDestino !== "#") {
    window.open(urlDestino, '_blank');
  }
}

// Clique individual: Magalu
document.getElementById('btnMagalu').addEventListener('click', function() {
  var termo = document.getElementById('inputBuscaGamer').value;
  var filtro = document.getElementById('selectFiltroGamer').value;
  if (termo) {
    abrirLink(gerarUrlDestino('magalu', termo, filtro));
  } else {
    alert("Digite um produto para buscar!");
  }
});

// Clique individual: Amazon
document.getElementById('btnAmazon').addEventListener('click', function() {
  var termo = document.getElementById('inputBuscaGamer').value;
  var filtro = document.getElementById('selectFiltroGamer').value;
  if (termo) {
    abrirLink(gerarUrlDestino('amazon', termo, filtro));
  } else {
    alert("Digite um produto para buscar!");
  }
});

// Envio do formulário geral por ENTER ou clique (Busca Dupla)
document.getElementById('formBusca').addEventListener('submit', function(e) {
  e.preventDefault();
  var termo = document.getElementById('inputBuscaGamer').value;
  var filtro = document.getElementById('selectFiltroGamer').value;
  if (termo) {
    abrirLink(gerarUrlDestino('magalu', termo, filtro));
    abrirLink(gerarUrlDestino('amazon', termo, filtro));
  }
});
