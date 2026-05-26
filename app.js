// Ativa o Service Worker do PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('PWA Ulinux Ativo com Sucesso!'))
    .catch(err => console.error('Erro no PWA:', err));
}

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
