"use strict";
var VERSAO_ATUAL = 107;
var PROTO = 1;
var MIN_JOGADORES = 3;
var MAX_JOGADORES = 27;

/* Personagens da turma (nome fixo) e genéricos (a pessoa escreve o nome).
   detalhe: faixa de matiz (hue) do detalhe liso da roupa que muda de cor. */
var PERSONAGENS = [
  { id: "avatar-raquete", nome: "Alê esportista", generico: false },
  { id: "avatar-canga-azul", nome: "Edu arara", generico: false },
  { id: "avatar-camisa-listrada", nome: "Jorge torcedor", generico: false },
  { id: "avatar-canga-tucanos", nome: "Valentina baby", generico: false },
  { id: "avatar-loira-listrada", nome: "Sol da Praia", generico: false },
  { id: "avatar-oculos-espelhados", nome: "Fernanda beach", generico: false },
  { id: "avatar-short-laranja", nome: "Rê na pose", generico: false },
  { id: "avatar-bolinhas-rosa", nome: "Lu sei lá", generico: false },
  { id: "avatar-short-amarelo", nome: "Gi que viaja", generico: false },
  { id: "avatar-mauricio-shoven", nome: "Maurício shoven", generico: false },
  { id: "avatar-bete-sorriso", nome: "Bete sorriso", generico: false },
  { id: "avatar-paty-eme", nome: "Paty eme", generico: false },
  { id: "avatar-cibele-taro", nome: "Cibele tarô", generico: false },
  { id: "avatar-generica-mulher", nome: "Mulher florida", generico: true },
  { id: "avatar-generico-homem", nome: "Homem florido", generico: true },
  { id: "avatar-generica-cacheada", nome: "Cacheada", generico: true, detalhe: [32, 68] },
  { id: "avatar-generica-loira-bone", nome: "Loira de boné", generico: true, detalhe: [322, 358] },
  { id: "avatar-generico-barba", nome: "De barba", generico: true, detalhe: [178, 205] },
  { id: "avatar-generico-chapeu", nome: "De chapéu", generico: true, detalhe: [34, 66] },
  { id: "avatar-generica-jovem-faixa", nome: "Jovem de faixa", generico: true, detalhe: [318, 352] },
  { id: "avatar-generica-jovem-chanel", nome: "Jovem chanel", generico: true, detalhe: [8, 26], satMin: 0.65, regiao: [0.36, 0.335, 0.60, 0.50] },
  { id: "avatar-generico-jovem-bone", nome: "Jovem de boné", generico: true, detalhe: [348, 14] },
  { id: "avatar-generico-jovem-loiro", nome: "Jovem loiro", generico: true, detalhe: [176, 202] },
  { id: "avatar-generico-careca-cadeira", nome: "Careca na cadeira", generico: true, detalhe: [200, 232] },
  { id: "avatar-generica-grisalha-cadeira", nome: "Grisalha na cadeira", generico: true, detalhe: [34, 64] },
  { id: "avatar-generico-grisalho-cadeira", nome: "Grisalho na cadeira", generico: true, detalhe: [188, 216] },
  { id: "avatar-generica-loira-cadeira", nome: "Loira na cadeira", generico: true, detalhe: [326, 354] }
];
function personagem(id) {
  for (var i = 0; i < PERSONAGENS.length; i++) if (PERSONAGENS[i].id === id) return PERSONAGENS[i];
  return PERSONAGENS[0];
}

var CORES = [
  { nome: "Vermelho", hex: "#e63946", hue: 355 }, { nome: "Laranja", hex: "#ff8a3d", hue: 26 },
  { nome: "Amarelo", hex: "#ffd23f", hue: 47 }, { nome: "Verde-limão", hex: "#8ac926", hue: 86 },
  { nome: "Verde", hex: "#2a9d5c", hue: 146 }, { nome: "Verde-água", hex: "#06d6a0", hue: 162 },
  { nome: "Turquesa", hex: "#0e9aa7", hue: 186 }, { nome: "Azul-céu", hex: "#4cc9f0", hue: 196 },
  { nome: "Azul", hex: "#4361ee", hue: 230 }, { nome: "Roxo", hex: "#7b2cbf", hue: 274 },
  { nome: "Lilás", hex: "#b388eb", hue: 266 }, { nome: "Rosa-choque", hex: "#ef476f", hue: 340 },
  { nome: "Rosa", hex: "#ff8fab", hue: 344 }, { nome: "Marrom", hex: "#9c6644", hue: 27 },
  { nome: "Preto", hex: "#2b2d42", hue: 236 }, { nome: "Vinho", hex: "#9d0208", hue: 358 },
  { nome: "Cinza", hex: "#8d99ae", hue: 216 }, { nome: "Dourado", hex: "#e0aa3e", hue: 42 },
  { nome: "Coral", hex: "#ff6b5e", hue: 5 }, { nome: "Menta", hex: "#80edc3", hue: 156 }
];
function cor(i) { return CORES[((i % CORES.length) + CORES.length) % CORES.length]; }

var CATEGORIAS = [
  { nome: "Praia", emoji: "🏖️", icone: "praia", palavras: ["Guarda-sol", "Cadeira de praia", "Protetor solar", "Sunga", "Biquíni", "Chinelo", "Castelo de areia", "Onda", "Prancha de surfe", "Raquete de beach tennis", "Água de coco", "Picolé", "Canga", "Óculos de sol", "Chapéu", "Bola de futevôlei", "Caranguejo", "Concha", "Estrela-do-mar", "Quiosque", "Rede de vôlei", "Boia", "Toalha", "Sorvete de casquinha"] },
  { nome: "Comidas", emoji: "🍕", icone: "comidas", palavras: ["Pizza", "Feijoada", "Churrasco", "Brigadeiro", "Açaí", "Pastel", "Coxinha", "Sushi", "Hambúrguer", "Macarrão", "Pão de queijo", "Tapioca", "Moqueca", "Farofa", "Pudim", "Milho cozido", "Queijo coalho", "Empada", "Esfiha", "Bolo de cenoura", "Salada de frutas", "Camarão", "Lasanha", "Pipoca"] },
  { nome: "Lugares", emoji: "🗺️", icone: "lugares", palavras: ["Praia", "Cinema", "Escola", "Hospital", "Aeroporto", "Shopping", "Parque", "Museu", "Estádio", "Igreja", "Mercado", "Farmácia", "Biblioteca", "Zoológico", "Cachoeira", "Montanha", "Fazenda", "Ilha", "Hotel", "Restaurante", "Academia", "Teatro", "Porto", "Feira livre"] },
  { nome: "Animais", emoji: "🦜", icone: "animais", palavras: ["Arara", "Tucano", "Pinguim", "Cachorro", "Gato", "Cavalo", "Elefante", "Girafa", "Leão", "Macaco", "Tartaruga", "Golfinho", "Tubarão", "Borboleta", "Abelha", "Coruja", "Flamingo", "Jacaré", "Coelho", "Pavão", "Periquito", "Águia", "Baleia", "Polvo"] },
  { nome: "Profissões", emoji: "👩‍⚕️", icone: "profissoes", palavras: ["Médico", "Professor", "Bombeiro", "Policial", "Padeiro", "Motorista", "Cantor", "Jogador de futebol", "Dentista", "Cabeleireiro", "Pedreiro", "Advogado", "Cozinheiro", "Salva-vidas", "Vendedor de praia", "Pescador", "Astronauta", "Fotógrafo", "Mecânico", "Enfermeiro", "Juiz", "Artista", "Carteiro", "Veterinário"] },
  { nome: "Objetos", emoji: "🎒", icone: "objetos", palavras: ["Celular", "Chave", "Relógio", "Mochila", "Guarda-chuva", "Bicicleta", "Violão", "Livro", "Cadeira", "Espelho", "Tesoura", "Garrafa", "Boné", "Carteira", "Fone de ouvido", "Câmera", "Vassoura", "Panela", "Travesseiro", "Escova de dente", "Lanterna", "Mala", "Bola", "Patins"] },
  { nome: "Esportes", emoji: "⚽", icone: "esportes", palavras: ["Futebol", "Vôlei de praia", "Surfe", "Beach tennis", "Natação", "Corrida", "Basquete", "Tênis", "Skate", "Ciclismo", "Judô", "Boxe", "Golfe", "Futevôlei", "Stand up paddle", "Mergulho", "Pesca", "Escalada", "Patinação", "Ginástica", "Remo", "Handebol", "Atletismo", "Capoeira"] },
  { nome: "Natureza", emoji: "🌴", icone: "natureza", palavras: ["Coqueiro", "Sol", "Lua", "Chuva", "Arco-íris", "Rio", "Floresta", "Vulcão", "Neve", "Deserto", "Lago", "Pedra", "Flor", "Árvore", "Nuvem", "Estrela", "Maré", "Areia", "Grama", "Montanha", "Caverna", "Geleira", "Trovão", "Brisa"] }  ,
  { nome: "Filmes e séries", emoji: "🎬", icone: "filmes", palavras: ["Cinema","Pipoca","Herói","Vilão","Romance","Terror","Comédia","Desenho animado","Novela","Série","Ator","Atriz","Diretor","Roteiro","Estreia","Bilheteria","Oscar","Dublagem","Legenda","Episódio","Temporada","Final feliz","Suspense","Aventura"] },
  { nome: "Tecnologia", emoji: "📱", icone: "tecnologia", palavras: ["Celular","Computador","Internet","Wi-Fi","Aplicativo","Senha","Foto","Vídeo","Mensagem","E-mail","Robô","Drone","Impressora","Teclado","Mouse","Tela","Bateria","Carregador","Jogo eletrônico","Rede social","Inteligência artificial","Satélite","Relógio inteligente","Fone sem fio"] },
  { nome: "Escola", emoji: "🎒", icone: "escola", palavras: ["Professor","Aluno","Caderno","Lápis","Borracha","Mochila","Prova","Recreio","Biblioteca","Quadro","Giz","Uniforme","Merenda","Ônibus escolar","Diretor","Matemática","Português","História","Geografia","Ciências","Educação física","Trabalho em grupo","Formatura","Sinal"] },
  { nome: "Roupas", emoji: "👕", icone: "roupas", palavras: ["Camiseta","Calça jeans","Vestido","Saia","Shorts","Casaco","Tênis","Sandália","Boné","Chapéu","Óculos de sol","Relógio","Pulseira","Colar","Brinco","Mochila","Pijama","Terno","Gravata","Meia","Luva","Cachecol","Biquíni","Sunga"] },
  { nome: "Transporte", emoji: "🚌", icone: "transporte", palavras: ["Ônibus","Carro","Moto","Bicicleta","Avião","Barco","Trem","Metrô","Caminhão","Helicóptero","Navio","Patinete","Skate","Táxi","Ambulância","Viatura","Trator","Balão","Submarino","Canoa","Jet ski","Caminhonete","Van","Foguete"] },
  { nome: "Música", emoji: "🎵", icone: "musica", palavras: ["Violão","Piano","Bateria","Flauta","Saxofone","Trompete","Violino","Cantor","Show","Palco","Microfone","Caixa de som","Fones","Dança","Samba","Forró","Rock","Pagode","Sertanejo","Funk","MPB","Coral","Orquestra","Karaokê"] }
];
// amplia as categorias originais
CATEGORIAS[0].palavras.push("Altinha","Jet ski","Caiaque","Snorkel","Esteira","Quiosque de praia","Bola de altinha","Mar calmo");
CATEGORIAS[1].palavras.push("Arroz e feijão","Bife acebolado","Salada","Sopa","Sorvete","Chocolate","Café da manhã","Suco natural");
CATEGORIAS[2].palavras.push("Padaria","Praça","Sítio","Chácara","Mirante","Calçadão","Orla","Feirinha");
CATEGORIAS[3].palavras.push("Capivara","Mico","Sagui","Onça","Anta","Tamanduá","Preguiça","Quati");
CATEGORIAS[4].palavras.push("Garçom","Recepcionista","Guia turístico","Barqueiro","Quiosqueiro","Professora","Dançarino","Músico");
CATEGORIAS[5].palavras.push("Óculos","Guarda-sol","Cadeira de praia","Caixa de som","Toalha","Protetor solar","Chinelo","Bolsa de praia");
CATEGORIAS[6].palavras.push("Altinha","Frescobol","Bodyboard","Kitesurf","Caiaque","Corrida na areia","Peteca","Slackline");
CATEGORIAS[7].palavras.push("Cachoeira","Nascente","Duna","Restinga","Manguezal","Pôr do sol","Nascer do sol","Maré baixa");

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function emojiImg(chave, cls) {
  var src = (window.EMOJIS_3D || {})[chave];
  if (!src) return "";
  return '<img class="emoji3d' + (cls ? " " + cls : "") + '" src="' + src + '" alt="" draggable="false">';
}
function normalizar(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
}
function embaralhar(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function uid() { return "j" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
var toastTimer = null;
function toast(msg, duracao) {
  var el = document.getElementById("toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.hidden = true; }, duracao || 3200);
}

/* Recolore o detalhe liso da roupa do genérico para a cor escolhida. */
var cacheRecolor = {};
function hueNaFaixa(h, faixa) {
  if (faixa[0] <= faixa[1]) return h >= faixa[0] && h <= faixa[1];
  return h >= faixa[0] || h <= faixa[1];
}
function avatarSrc(personagemId, corIdx, aoPronto) {
  var base = (window.AVATARES || {})[personagemId] || "";
  var p = personagem(personagemId);
  if (!p.detalhe || corIdx == null) return base;
  var chave = personagemId + ":" + corIdx;
  if (cacheRecolor[chave]) return cacheRecolor[chave];
  var img = new Image();
  img.onload = function () {
    try {
      var c = document.createElement("canvas");
      var escala = Math.min(1, 360 / img.naturalWidth);
      c.width = Math.round(img.naturalWidth * escala); c.height = Math.round(img.naturalHeight * escala);
      var ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, c.width, c.height);
      var dados = ctx.getImageData(0, 0, c.width, c.height);
      var d = dados.data, alvo = cor(corIdx).hue;
      for (var i = 0; i < d.length; i += 4) {
        var r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b), dif = mx - mn;
        if (dif < 0.18 || mx < 0.25) continue;
        var h;
        if (mx === r) h = ((g - b) / dif) % 6; else if (mx === g) h = (b - r) / dif + 2; else h = (r - g) / dif + 4;
        h = h * 60; if (h < 0) h += 360;
        if (!hueNaFaixa(h, p.detalhe)) continue;
        var s = mx === 0 ? 0 : dif / mx, v = mx;
        if (p.satMin && s < p.satMin) continue;
        if (p.regiao) {
          var px = (i / 4) % c.width, py = Math.floor(i / 4 / c.width);
          if (px < p.regiao[0] * c.width || px > p.regiao[2] * c.width ||
              py < p.regiao[1] * c.height || py > p.regiao[3] * c.height) continue;
        }
        var hh = alvo / 60, f = hh - Math.floor(hh);
        var p1 = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f));
        var rr, gg, bb;
        switch (Math.floor(hh) % 6) {
          case 0: rr = v; gg = t; bb = p1; break;
          case 1: rr = q; gg = v; bb = p1; break;
          case 2: rr = p1; gg = v; bb = t; break;
          case 3: rr = p1; gg = q; bb = v; break;
          case 4: rr = t; gg = p1; bb = v; break;
          default: rr = v; gg = p1; bb = q;
        }
        d[i] = rr * 255; d[i + 1] = gg * 255; d[i + 2] = bb * 255;
      }
      ctx.putImageData(dados, 0, 0);
      cacheRecolor[chave] = c.toDataURL("image/webp", 0.85);
    } catch (e) { cacheRecolor[chave] = base; }
    if (aoPronto) aoPronto(cacheRecolor[chave]);
  };
  img.src = base;
  return base;
}
function imgAvatar(jogador, classe) {
  var src = avatarSrc(jogador.personagem, jogador.cor, function () { render(); });
  return '<img decoding="async" class="' + (classe || "avatar") + '" src="' + src + '" alt="" style="border-color:' + cor(jogador.cor).hex + '">';
}

var ui = {
  tela: "home",
  modo: null,               // "solo" | "sala"
  jogadores: [],            // {id,nome,personagem,cor,pontos,vezesImpostor}
  rodada: null,             // {categoria,palavra,impostorId,ordem,votos,acusadoId,palpite,empate}
  fase: null,               // revelar|discussao|votacao|palpite|resultado
  revelarIdx: 0,
  revelado: false,
  votoSelecionado: null,
  categoriaSel: null,
  modoJogo: "classico",
  qtdImpostores: 1,
  soloQtd: 6,
  soloSlots: [],
  seletor: null,            // {personagem,cor,nome,aoConfirmar,ocupados}
  sala: null,               // {codigo,meuId,anfitriao,cliente,estado,privado,conectado}
  entradaCodigo: "",
  palpiteTexto: "",
  perspectiva: null, // sala teste XXX: jogador que voce esta controlando
  ordemComeca: null,        // ordem definida pelo adm: [ids] ou null (escolher a cada rodada)
  ultimoComecaId: null,     // quem comecou a rodada anterior (proxima pessoa da ordem)
  ordemRascunho: null       // edicao em andamento na tela Ordem de quem comeca
};

function jogadorPorId(id) {
  for (var i = 0; i < ui.jogadores.length; i++) if (ui.jogadores[i].id === id) return ui.jogadores[i];
  return null;
}
function jogadoresAtivos() { return ui.jogadores.filter(function (j) { return !j.inativo; }); }
function ehImpostor(id) {
  if (!ui.rodada) return false;
  var lista = ui.rodada.impostores || (ui.rodada.impostorId ? [ui.rodada.impostorId] : []);
  return lista.indexOf(id) >= 0;
}
function segredoDe(id) {
  var r = ui.rodada;
  if (ehImpostor(id) && r.modo !== "infiltrado") return { impostor: true, palavra: null, categoria: r.categoria };
  if (ehImpostor(id) && r.modo === "infiltrado") return { impostor: false, palavra: r.palavraFalsa, categoria: r.categoria };
  return { impostor: false, palavra: r.palavra, categoria: r.categoria };
}
function garantirStats(j) {
  if (j.vezesImpostor == null) j.vezesImpostor = 0;
  if (j.escapou == null) j.escapou = 0;
  if (j.votosCertos == null) j.votosCertos = 0;
  return j;
}
/* Historico de 30 dias: palavras e impostores, guardado no aparelho. */
var HIST_MS = 30 * 24 * 60 * 60 * 1000;
function historico() {
  try {
    var h = JSON.parse(localStorage.getItem("impostor-historico") || "[]");
    var corte = Date.now() - HIST_MS;
    h = h.filter(function (e) { return e && e.t > corte; });
    localStorage.setItem("impostor-historico", JSON.stringify(h));
    return h;
  } catch (e) { return []; }
}
function registrarHistorico(palavra, impostores) {
  try {
    var h = historico();
    h.push({ t: Date.now(), palavra: palavra, impostores: impostores.map(function (j) { return j.personagem + "|" + j.nome; }) });
    localStorage.setItem("impostor-historico", JSON.stringify(h.slice(-500)));
  } catch (e) {}
}
function souAnfitriao() { return ui.modo === "solo" || ui.modo === "teste" || (ui.sala && ui.sala.anfitriao); }
function meuJogador() { if (ui.modo === "teste") return jogadorPorId(ui.perspectiva); return ui.sala ? jogadorPorId(ui.sala.meuId) : null; }
function botaoCodigo() {
  if (ui.modo !== "sala" || !ui.sala) return "";
  return '<button class="codigo-botao" data-action="ver-codigo">Código da sala: <strong>' + esc(ui.sala.codigo) + '</strong></button>';
}
function barraPerspectiva() {
  if (ui.modo !== "teste") return "";
  return '<div class="barra-teste">' + ui.jogadores.map(function (j) {
    return '<button class="chip-teste' + (j.id === ui.perspectiva ? " ativo" : "") + '" data-action="perspectiva" data-id="' + j.id + '" aria-label="' + esc(j.nome) + '">' + imgAvatar(j) + '</button>';
  }).join("") + '</div>';
}
function iniciarSalaTeste(escolha) {
  var meuId = uid();
  var turma = embaralhar(PERSONAGENS.filter(function (p) { return !p.generico && p.id !== escolha.personagem; })).slice(0, 5);
  var coresTeste = embaralhar(CORES.map(function (_, i) { return i; }).filter(function (i) { return i !== escolha.cor; }));
  ui.jogadores = [Object.assign({ id: meuId, pontos: 0, vezesImpostor: 0, escapou: 0, votosCertos: 0 }, escolha)].concat(turma.map(function (p, i) {
    return { id: uid(), nome: p.nome, personagem: p.id, cor: coresTeste[i], pontos: 0, vezesImpostor: 0, escapou: 0, votosCertos: 0 };
  }));
  ui.sala = { codigo: "XXX", meuId: meuId, anfitriao: true, anfitriaoId: meuId, cliente: null, conectado: true, privado: null, brokerIdx: 0 };
  ui.modo = "teste";
  ui.perspectiva = meuId;
  ui.rodada = null; ui.fase = null;
  ui.ordemComeca = null; ui.ultimoComecaId = null; ui.ordemRascunho = null;
  ui.tela = "lobby";
  render();
}

var _ultimoHTML = "";
function render() {
  var app = document.getElementById("app");
  var html = "";
  if (ui.tela === "home") html = telaHome();
  else if (ui.tela === "solo-setup") html = telaSoloSetup();
  else if (ui.tela === "categoria") html = telaCategoria();
  else if (ui.tela === "jogo") html = telaJogo();
  else if (ui.tela === "sala-entrada") html = telaSalaEntrada();
  else if (ui.tela === "lobby") html = telaLobby();
  else if (ui.tela === "ordem-comeca") html = telaOrdemComeca();
  if (html !== _ultimoHTML) { _ultimoHTML = html; app.innerHTML = html; }
  if (ui.tela === "lobby") desenharQR();
  var meta = document.querySelector('meta[name="theme-color"]');
  var corTopo = "#bfeef2";   /* mesma cor no topo de todas as telas */
  if (meta) meta.setAttribute("content", corTopo);
  document.documentElement.style.backgroundColor = corTopo;
}

function ultimaSala() {
  try {
    var u = JSON.parse(localStorage.getItem("impostor-ultima-sala") || "null");
    if (u && u.quando && Date.now() - u.quando > 24 * 60 * 60 * 1000) {
      localStorage.removeItem("impostor-ultima-sala");
      return null;
    }
    return u;
  } catch (e) { return null; }
}
function telaHome() {
  return '<div class="tela">' +
    '<div class="home-bg" style="background-image:url(' + (window.AVATARES || {})._fundo + ')"></div>' +
    '<div class="home-veu"></div>' +
    '<div class="home-conteudo">' +
      '<h1 class="titulo">Impostor<br>da <span class="praia">Praia</span></h1>' +
      '<p class="subtitulo">Descubra quem é!</p>' +
      '<div class="home-botoes">' +
        '<button class="btn" data-action="modo-sala"><span>Vários celulares</span></button>' +
        '<button class="btn btn-azul" data-action="modo-solo"><span>Um celular</span></button>' +
        (ultimaSala() ? '<button class="btn" data-action="voltar-sala"><span>Voltar para a sala ' + esc(ultimaSala().codigo) + '</span></button>' : '') +
        '<button class="como-jogar-link" data-action="como-jogar">Como jogar</button>' +
      '</div>' +
      '<div class="versao">Impostor da Praia · versão ' + VERSAO_ATUAL + '</div>' +
    '</div></div>';
}

function topo(titulo, voltarAcao) {
  return '<div class="topo">' +
    (voltarAcao ? '<button class="voltar" data-action="' + voltarAcao + '" aria-label="Voltar">←</button>' : '<div class="espaco-topo"></div>') +
    '<h2>' + esc(titulo) + '</h2><div class="espaco-topo"></div></div>';
}

/* ---------- seletor de personagem (modal) ---------- */
function abrirSeletor(opcoes) {
  ui.seletor = {
    personagem: opcoes.personagem || PERSONAGENS[0].id,
    cor: corAleatoria(opcoes.ocupados || []),   // cor sorteada, sem escolha
    nome: opcoes.nome || "",
    ocupados: opcoes.ocupados || [],   // [{personagem,cor}]
    aoConfirmar: opcoes.aoConfirmar
  };
  renderModal();
}
function corAleatoria(ocupados) {
  var livres = CORES.map(function (_, i) { return i; })
    .filter(function (i) { return !ocupados.some(function (o) { return o.cor === i; }); });
  if (!livres.length) return Math.floor(Math.random() * CORES.length);
  return livres[Math.floor(Math.random() * livres.length)];
}
function corOcupada(corIdx) {
  if (!ui.seletor) return false;
  return ui.seletor.ocupados.some(function (o) { return o.cor === corIdx; });
}
function fecharModal() {
  var _v = document.querySelector(".video-jogador-video");
  if (_v) { try { _v.pause(); } catch (e) {} }
  ui.videoAberto = false;
  ui.seletor = null;
  document.getElementById("modal").innerHTML = "";
}
function ocupado(personagemId, corIdx) {
  if (!ui.seletor) return false;
  return ui.seletor.ocupados.some(function (o) {
    var p = personagem(personagemId);
    if (!p.generico) return o.personagem === personagemId;
    return o.personagem === personagemId && o.cor === corIdx;
  });
}
function renderModal() {
  var modal = document.getElementById("modal");
  if (!ui.seletor) { modal.innerHTML = ""; return; }
  var s = ui.seletor;
  var p = personagem(s.personagem);
  function grade(lista) {
    return '<div class="carrossel-personagens">' + lista.map(function (per) {
      var oc = ocupado(per.id, s.cor);
      return '<button class="personagem' + (s.personagem === per.id ? " selecionado" : "") + (oc ? " ocupado" : "") +
        '" data-action="sel-personagem" data-id="' + per.id + '"' + (oc ? " disabled" : "") + '>' +
        '<img style="aspect-ratio:' + (per.generico ? "4/5" : "9/16") + '" src="' + avatarSrc(per.id, per.generico ? s.cor : null, function () { renderModal(); }) + '" alt="">' +
        (per.generico ? '' : '<span class="pnome">' + esc(per.nome) + '</span>') + '</button>';
    }).join("") + '</div>';
  }
  var turma = PERSONAGENS.filter(function (x) { return !x.generico; })
    .sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });
  var genericos = PERSONAGENS.filter(function (x) { return x.generico; });
  var previaJogador = { personagem: s.personagem, cor: s.cor };
  modal.innerHTML =
    '<div class="modal-fundo tela-cheia"><div class="modal-caixa">' +
      '<h3>Escolha seu personagem</h3>' +
      '<div class="modal-conteudo">' +
        '<div class="previa"><img class="avatar-grande" style="aspect-ratio:' + (p.generico ? "4/5" : "9/16") + ';border-color:' + cor(s.cor).hex + '" src="' + avatarSrc(s.personagem, p.generico ? s.cor : null, function () { renderModal(); }) + '" alt="">' +
          '<div class="nome-previa" style="color:' + cor(s.cor).hex + '">' +
            esc(p.generico ? (s.nome || "Digite seu nome") : p.nome) + '</div></div>' +
        (p.generico
          ? '<label class="rotulo" for="nome-generico">Seu nome</label>' +
            '<input id="nome-generico" class="campo" maxlength="20" placeholder="Digite seu nome" value="' + esc(s.nome) + '" autocomplete="off">'
          : '') +
        '<div class="secao-titulo">Turma da praia <span class="arraste-dica">← arraste pro lado →</span></div>' + grade(turma) +
        '<div class="secao-titulo">Personagens genéricos <span class="arraste-dica">← arraste pro lado →</span></div>' + grade(genericos) +
      '</div>' +
      '<div class="rodape-acoes">' +
        '<button class="btn" data-action="sel-confirmar">Confirmar</button>' +
        '<button class="cancelar-frase" data-action="sel-cancelar">Cancelar</button>' +
      '</div>' +
    '</div></div>';
  var sel = modal.querySelector(".personagem.selecionado");
  if (sel && ui._scrollCarrossel) {
    var trilho = sel.closest(".carrossel-personagens");
    if (trilho) {
      var de = ui._scrollCarrossel[[].indexOf.call(modal.querySelectorAll(".carrossel-personagens"), trilho)] || 0;
      trilho.style.scrollSnapType = "none";
      trilho.scrollLeft = de;
      var para = sel.offsetLeft - (trilho.clientWidth - sel.offsetWidth) / 2;
      var inicio = null;
      var passo = function (t) {
        if (!inicio) inicio = t;
        var k = Math.min(1, (t - inicio) / 1600);
        var e = 1 - Math.pow(1 - k, 3);
        trilho.scrollLeft = de + (para - de) * e;
        if (k < 1) requestAnimationFrame(passo); else trilho.style.scrollSnapType = "";
      };
      requestAnimationFrame(passo);
    }
    ui._scrollCarrossel = null;
  } else if (sel) sel.scrollIntoView({ block: "nearest", inline: "center" });
  var input = document.getElementById("nome-generico");
  if (input) {
    if (ui.seletor.focarNome) input.focus();
    input.addEventListener("input", function () {
    ui.seletor.nome = input.value; ui.seletor.focarNome = false;
    var nomeEl = modal.querySelector(".nome-previa");
    if (nomeEl) nomeEl.textContent = input.value || "Digite seu nome";
    });
  }
}

/* ---------- um celular só: montagem ---------- */
function iniciarSolo() {
  ui.modo = "solo";
  ui.soloQtd = MIN_JOGADORES;
  ui.soloSlots = [];
  for (var i = 0; i < ui.soloQtd; i++) ui.soloSlots.push(null);
  ui.tela = "solo-setup";
  render();
}
function telaSoloSetup() {
  var prontos = ui.soloSlots.filter(Boolean).length;
  var escolhidos = ui.soloSlots.map(function (slot, i) { return slot ? { slot: slot, i: i } : null; }).filter(Boolean);
  var vazios = ui.soloSlots.map(function (slot, i) { return slot ? null : i; }).filter(function (i) { return i != null; });
  return '<div class="tela tela-areia">' + topo("Um celular", "voltar-home") +
    '<div class="conteudo">' +
      '<p class="dica">Quantas pessoas vão jogar? Depois toque em cada lugar pra escolher o personagem.</p>' +
      '<div class="stepper"><button data-action="solo-menos" aria-label="Menos">−</button>' +
      '<div class="num">' + ui.soloQtd + '</div>' +
      '<button data-action="solo-mais" aria-label="Mais">+</button></div>' +
      (escolhidos.length
        ? '<div class="fila-escolhidos">' + escolhidos.map(function (e) {
            return '<button class="escolhido" data-action="solo-escolher" data-id="' + e.i + '" aria-label="' + esc(e.slot.nome) + '">' +
              imgAvatar(e.slot) + '</button>';
          }).join("") + '</div>'
        : '') +
      '<div class="lista-jogadores">' + vazios.map(function (i) {
        return '<button class="jogador" data-action="solo-escolher" data-id="' + i + '">' +
          '<div class="avatar" style="display:flex;align-items:center;justify-content:center;font-size:30px">＋</div>' +
          '<span class="nome">Jogador ' + (i + 1) + ' — escolher</span></button>';
      }).join("") + '</div>' +
    '</div>' +
    '<div class="rodape-acoes"><button class="btn" data-action="solo-comecar"' +
      (prontos === ui.soloQtd && ui.soloQtd >= MIN_JOGADORES ? "" : " disabled") + '>Escolher a categoria</button></div>' +
  '</div>';
}
function escolherSlotSolo(i) {
  var atual = ui.soloSlots[i];
  var ocupados = ui.soloSlots.filter(function (s, j) { return s && j !== i; })
    .map(function (s) { return { personagem: s.personagem, cor: s.cor }; });
  abrirSeletor({
    personagem: atual ? atual.personagem : PERSONAGENS[i % PERSONAGENS.length].id,
    cor: atual ? atual.cor : i % CORES.length,
    nome: atual && personagem(atual.personagem).generico ? atual.nome : "",
    ocupados: ocupados,
    aoConfirmar: function (escolha) {
      ui.soloSlots[i] = escolha;
      render();
    }
  });
}

/* ---------- categoria e rodada ---------- */
function telaCategoria() {
  var maxImp = Math.max(1, Math.min(3, jogadoresAtivos().length - 1));
  if (ui.qtdImpostores > maxImp) ui.qtdImpostores = maxImp;
  var infiltrado = ui.modoJogo === "infiltrado";
  return '<div class="tela tela-areia tela-categoria">' + topo("Escolha a categoria", ui.modo === "solo" ? "voltar-solo" : "voltar-lobby") +
    '<div class="conteudo">' +
      '<div class="opcoes-rodada">' +
        '<div class="opcao-linha"><span class="opcao-rotulo">Modo</span>' +
          '<button class="opcao-btn' + (!infiltrado ? " selecionada" : "") + '" data-action="modo-jogo" data-id="classico">Clássico</button>' +
          '<button class="opcao-btn' + (infiltrado ? " selecionada" : "") + '" data-action="modo-jogo" data-id="infiltrado">Infiltrado</button></div>' +
        '<div class="opcao-linha"><span class="opcao-rotulo">' + (infiltrado ? "Infiltrados" : "Impostores") + '</span>' +
          [1,2,3].map(function (n) {
            return '<button class="opcao-btn' + (ui.qtdImpostores === n ? " selecionada" : "") + '" data-action="qtd-impostores" data-id="' + n + '"' + (n > maxImp ? " disabled" : "") + '>' + n + '</button>';
          }).join("") + '</div>' +
      '</div>' +
      '<p class="dica">' + (infiltrado
        ? "No Infiltrado, quem é o impostor recebe outra palavra parecida e nem sabe que é o impostor!"
        : "O impostor não sabe a palavra. Todo o resto vai saber a palavra secreta.") + '</p>' +
      '<div class="grade-categorias">' +
        '<button class="categoria' + (ui.categoriaSel === -1 ? " selecionada" : "") +
          '" data-action="categoria" data-id="-1"><span class="emoji">' + emojiImg("todas") + '</span>Todas</button>' +
        CATEGORIAS.map(function (c, i) {
        return '<button class="categoria' + (ui.categoriaSel === i ? " selecionada" : "") +
          '" data-action="categoria" data-id="' + i + '"><span class="emoji">' + emojiImg(c.icone) + '</span>' + esc(c.nome) + '</button>';
      }).join("") + '</div>' +
    '</div>' +
    '<div class="rodape-acoes"><button class="btn" data-action="comecar-rodada"' +
      (ui.categoriaSel == null ? " disabled" : "") + '>Começar a rodada</button></div>' +
  '</div>';
}
function novaRodada(categoriaIdx) {
  var cat = categoriaIdx === -1
    ? CATEGORIAS[Math.floor(Math.random() * CATEGORIAS.length)]
    : CATEGORIAS[categoriaIdx];
  var hist = historico();
  var palavrasRecentes = {};
  hist.forEach(function (e) { palavrasRecentes[e.palavra] = true; });
  var livres = cat.palavras.filter(function (p) { return !palavrasRecentes[p]; });
  var pool = livres.length ? livres : cat.palavras;
  var palavra = pool[Math.floor(Math.random() * pool.length)];
  var falsas = cat.palavras.filter(function (p) { return p !== palavra; });
  var palavraFalsa = falsas[Math.floor(Math.random() * falsas.length)];
  var qtd = Math.max(1, Math.min(3, ui.qtdImpostores || 1, jogadoresAtivos().length - 1));
  var contagemHist = {};
  hist.forEach(function (e) { (e.impostores || []).forEach(function (k) { contagemHist[k] = (contagemHist[k] || 0) + 1; }); });
  var ordenados = embaralhar(jogadoresAtivos().slice()).sort(function (a, b) {
    var pa = (a.vezesImpostor || 0) * 100 + (contagemHist[a.personagem + "|" + a.nome] || 0);
    var pb = (b.vezesImpostor || 0) * 100 + (contagemHist[b.personagem + "|" + b.nome] || 0);
    return pa - pb;
  });
  var impostores = ordenados.slice(0, qtd);
  impostores.forEach(function (j) { garantirStats(j); j.vezesImpostor++; });
  registrarHistorico(palavra, impostores);
  ui.rodada = {
    categoria: cat.nome, palavra: palavra, palavraFalsa: palavraFalsa,
    modo: ui.modoJogo || "classico",
    impostores: impostores.map(function (j) { return j.id; }),
    impostorId: impostores[0].id,
    ordem: embaralhar(jogadoresAtivos().map(function (j) { return j.id; })),
    votos: {}, viu: {}, acusadoId: null, palpite: null, empate: false, pontosRodada: {}
  };
  ui.fase = "revelar";
  ui.revelarIdx = 0;
  ui.revelado = false;
  ui.votoSelecionado = null;
  ui.palpiteTexto = "";
  ui._brilhou = false;
  ui._meuVoto = null;
  ui.tela = "jogo";
}
function tocarSom() {
  try {
    var ctx = tocarSom.ctx || (tocarSom.ctx = new (window.AudioContext || window.webkitAudioContext)());
    [880, 1318].forEach(function (f, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; o.type = "sine";
      g.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.16);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.16); o.stop(ctx.currentTime + i * 0.16 + 0.5);
    });
  } catch (e) {}
}
function participantesRodada() {
  /* quem esta na rodada e ativo (quem entrou no meio nao trava a rodada) */
  if (!ui.rodada) return jogadoresAtivos();
  return (ui.rodada.ordem || []).map(jogadorPorId).filter(function (j) { return j && !j.inativo; });
}
function todosViram() {
  return ui.rodada && participantesRodada().length > 0 &&
    participantesRodada().every(function (j) { return (ui.rodada.viu || {})[j.id]; });
}
setInterval(function () {
  if (!ui.rodada || ui.modo === "solo") return;
  var meuId = ui.modo === "teste" ? ui.perspectiva : (ui.sala && ui.sala.meuId);
  if (!meuId) return;
  var pendente = (ui.fase === "revelar" && !(ui.rodada.viu || {})[meuId]) ||
                 (ui.fase === "votacao" && !ui.rodada.votos[meuId]);
  if (!pendente) return;
  var tela = document.querySelector(".tela");
  if (tela) { tela.classList.remove("brilha"); void tela.offsetWidth; tela.classList.add("brilha"); }
  tocarSom();
}, 10000);
function conferirTodosViram() {
  if (todosViram() && !ui._brilhou) { ui._brilhou = true; tocarSom(); }
}
function apurarVotos() {
  abrirSegredoFechado();
  var contagem = {};
  Object.keys(ui.rodada.votos).forEach(function (vid) {
    var alvo = ui.rodada.votos[vid];
    contagem[alvo] = (contagem[alvo] || 0) + 1;
  });
  var maior = 0, vencedores = [];
  Object.keys(contagem).forEach(function (id) {
    if (contagem[id] > maior) { maior = contagem[id]; vencedores = [id]; }
    else if (contagem[id] === maior) vencedores.push(id);
  });
  if (vencedores.length !== 1) {
    ui.rodada.empate = true;
    ui.rodada.acusadoId = null;
    finalizarRodada();
  } else {
    ui.rodada.acusadoId = vencedores[0];
    finalizarRodada();
  }
}
function mostrarQuemComeca() {
  var j = ui.rodada && ui.rodada.comecaId ? jogadorPorId(ui.rodada.comecaId) : null;
  if (!j) return;
  document.getElementById("modal").innerHTML =
    '<div class="modal-fundo"><div class="modal-caixa"><h3>' + esc(j.nome) + ' começa!</h3>' +
    imgAvatar(j, "avatar-grande") +
    '<p class="dica">Depois segue no <strong>sentido horário</strong>. ↻</p>' +
    '<button class="btn" data-action="fechar-modal">Vamos lá!</button></div></div>';
}
/* ---------- ordem de quem comeca (definida pelo adm) ---------- */
function ordemComecaNormalizada() {
  if (!ui.ordemComeca || !ui.ordemComeca.length) return null;
  var vistos = {}, ordem = [];
  ui.ordemComeca.forEach(function (id) {
    if (!vistos[id] && jogadorPorId(id)) { vistos[id] = true; ordem.push(id); }
  });
  /* quem entrou depois entra no fim da ordem */
  ui.jogadores.forEach(function (j) { if (!vistos[j.id]) { vistos[j.id] = true; ordem.push(j.id); } });
  return ordem.length ? ordem : null;
}
function proximoDaOrdem() {
  var ordem = ordemComecaNormalizada();
  if (!ordem) return null;
  var inicio = ui.ultimoComecaId ? ordem.indexOf(ui.ultimoComecaId) : -1;
  for (var k = 1; k <= ordem.length; k++) {
    var j = jogadorPorId(ordem[(inicio + k) % ordem.length]);
    if (j && !j.inativo) return j.id; /* inativos sao pulados */
  }
  return null;
}
function telaOrdemComeca() {
  var rascunho = ui.ordemRascunho || [];
  return '<div class="tela tela-areia">' + topo("Ordem de quem começa", "ordem-cancelar") +
    '<div class="conteudo">' +
      '<p class="dica">Monte a ordem com as setinhas. A cada rodada começa a próxima pessoa da ordem; depois segue no <strong>sentido horário</strong>. ↻</p>' +
      '<div class="lista-jogadores">' + rascunho.map(function (id, i) {
        var j = jogadorPorId(id);
        if (!j) return "";
        return '<div class="jogador ordem-linha">' +
          '<span class="ordem-num">' + (i + 1) + 'º</span>' + imgAvatar(j) +
          '<span class="nome">' + esc(j.nome) + (j.inativo ? ' <span class="ordem-inativo">(fora)</span>' : '') + '</span>' +
          '<span class="ordem-setas">' +
            '<button class="ordem-seta" data-action="ordem-sobe" data-id="' + id + '" aria-label="Subir ' + esc(j.nome) + '"' + (i === 0 ? " disabled" : "") + '>▲</button>' +
            '<button class="ordem-seta" data-action="ordem-desce" data-id="' + id + '" aria-label="Descer ' + esc(j.nome) + '"' + (i === rascunho.length - 1 ? " disabled" : "") + '>▼</button>' +
          '</span></div>';
      }).join("") + '</div>' +
    '</div>' +
    '<div class="rodape-acoes">' +
      '<button class="btn" data-action="ordem-confirmar">Confirmar a ordem</button>' +
      '<button class="btn btn-claro btn-pequeno" data-action="ordem-cancelar">Cancelar</button>' +
    '</div></div>';
}
function encerrarVotacao() {
  var faltam = participantesRodada().filter(function (j) { return !ui.rodada.votos[j.id]; });
  if (!faltam.length) { fecharModal(); if (ui.modo === "sala" && !souAnfitriao()) { render(); return; } apurarVotos(); if (ui.modo === "sala") transmitirEstado(); render(); return; }
  document.getElementById("modal").innerHTML =
    '<div class="modal-fundo"><div class="modal-caixa"><h3>Faltou votar</h3>' +
    '<p class="dica">Pergunte o voto de quem ainda não o fez e registre pra ele(a).</p>' +
    '<div class="lista-jogadores">' + faltam.map(function (j) {
      return '<button class="jogador" data-action="votar-por" data-id="' + j.id + '">' + imgAvatar(j) +
        '<span class="nome">' + esc(j.nome) + '</span></button>';
    }).join("") + '</div>' +
    '<button class="btn btn-claro" style="margin-top:12px" data-action="fechar-modal">Cancelar</button></div></div>';
}
function finalizarRodada() {
  var r = ui.rodada;
  if (r._finalizada) { ui.fase = "resultado"; return; }
  r._finalizada = true;
  r.pontosRodada = {};
  function dar(id, pts) {
    r.pontosRodada[id] = (r.pontosRodada[id] || 0) + pts;
    var j = jogadorPorId(id);
    if (j) j.pontos += pts;
  }
  ui.jogadores.forEach(garantirStats);
  var descoberto = ehImpostor(r.acusadoId);
  var temVotos = Object.keys(r.votos || {}).length > 0;
  if (temVotos) {
    Object.keys(r.votos).forEach(function (vid) {
      if (ehImpostor(r.votos[vid])) {
        dar(vid, 2);
        var votante = jogadorPorId(vid);
        if (votante) votante.votosCertos++;
      }
    });
  } else if (descoberto) {
    /* um celular: a turma acertou junta, cada nao-impostor ganha 2 */
    ui.jogadores.forEach(function (j) { if (!ehImpostor(j.id)) dar(j.id, 2); });
  }
  if (!descoberto) {
    (r.impostores || [r.impostorId]).forEach(function (id) {
      dar(id, 4);
      var j = jogadorPorId(id);
      if (j) j.escapou++;
    });
  }
  ui.fase = "resultado";
}

/* ---------- telas da rodada ---------- */
function listaOrdem(mostrarVotos) {
  return '<div class="lista-jogadores">' + ui.rodada.ordem.map(function (id, i) {
    var j = jogadorPorId(id);
    if (!j) return "";
    var extra = "";
    if (mostrarVotos) {
      var n = Object.keys(ui.rodada.votos).filter(function (v) { return ui.rodada.votos[v] === id; }).length;
      if (n) extra = '<span class="pontos">' + n + (n === 1 ? " voto" : " votos") + '</span>';
    }
    return '<div class="jogador">' + imgAvatar(j) +
      '<span class="nome">' + (i + 1) + '. ' + esc(j.nome) + '</span>' + extra + '</div>';
  }).join("") + '</div>';
}
function estatisticasHTML() {
  return '<div class="cartao"><div class="secao-titulo secao-fixa" style="margin-top:0">Estatísticas da turma</div>' +
    '<div class="estat-cabecalho"><span class="estat-quem"></span><span>Impostor</span><span>Escapou</span><span>Votos certos</span></div>' +
    ui.jogadores.slice().sort(function (a, b) { return b.pontos - a.pontos; }).map(function (j) {
      garantirStats(j);
      return '<div class="estat-linha">' + imgAvatar(j) +
        '<span class="estat-nome">' + esc(j.nome) + '</span>' +
        '<span class="estat-num">' + j.vezesImpostor + '</span>' +
        '<span class="estat-num">' + j.escapou + '</span>' +
        '<span class="estat-num">' + j.votosCertos + '</span></div>';
    }).join("") + '</div>';
}
function placarHTML() {
  var ordenados = ui.jogadores.slice().sort(function (a, b) { return b.pontos - a.pontos; });
  return '<div class="cartao"><div class="secao-titulo secao-fixa" style="margin-top:0">Placar</div><div class="placar-grade">' +
    ordenados.map(function (j, i) {
      return '<div class="placar-item"><span class="avatar-pos">' + imgAvatar(j) + '<span class="pos-selo">' + (i + 1) + 'º</span><span class="pontos-selo">' + j.pontos + '</span></span>' +
        '<span class="placar-nome">' + esc(j.nome) + '</span></div>';
    }).join("") + '</div></div>';
}

function quemVotouHTML() {
  var r = ui.rodada;
  if (!r || ui.modo === "solo" || !r.votos) return "";
  var linhas = (r.ordem || []).filter(function (id) { return r.votos[id] && jogadorPorId(id) && jogadorPorId(r.votos[id]); });
  if (!linhas.length) return "";
  return '<div class="cartao"><div class="secao-titulo secao-fixa" style="margin-top:0">Quem votou em quem</div>' +
    linhas.map(function (id) {
      var quem = jogadorPorId(id), alvo = jogadorPorId(r.votos[id]);
      return '<div class="voto-linha" aria-label="' + esc(quem.nome) + ' votou em ' + esc(alvo.nome) + '">' +
        imgAvatar(quem) + '<span class="voto-seta" aria-hidden="true">→</span>' + imgAvatar(alvo) + '</div>';
    }).join("") + '</div>';
}

function lequesHTML() {
  var porLeque = ui.jogadores.length > 18 ? 9 : 6;
  var leques = [];
  for (var k = 0; k < ui.jogadores.length; k += porLeque) leques.push(ui.jogadores.slice(k, k + porLeque));
  return '<div class="leques">' + leques.map(function (grupo) {
    return '<div class="leque' + (grupo.length > 6 ? " muitos" : "") + '">' + grupo.map(function (j, i) {
      var meio = (grupo.length - 1) / 2;
      var giro = (i - meio) * Math.min(9, 54 / Math.max(1, grupo.length));
      var sobe = Math.abs(i - meio) * 7;
      return '<span class="leque-item" style="transform:rotate(' + giro + 'deg) translateY(' + sobe + 'px);z-index:' + (i + 1) + '">' + imgAvatar(j) + '</span>';
    }).join("") + '</div>';
  }).join("") + '</div>';
}
function telaJogo() {
  var r = ui.rodada;
  if (!r) return telaHome();
  if (ui.fase === "revelar") return telaRevelar();
  if (ui.fase === "discussao") {
    var acoes = "";
    if (ui.modo === "solo") acoes = '<button class="btn" data-action="ir-votacao">Ir pra votação</button>' +
      '<button class="btn btn-claro btn-pequeno" data-action="esqueceu">← Alguém esqueceu? Ver o segredo de novo</button>';
    else if (ui.modo === "teste") acoes = '<button class="btn" data-action="ir-votacao">Ir pra votação</button>';
    else if (souAnfitriao()) acoes = '<button class="btn" data-action="ir-votacao">Ir pra votação</button>' +
      '<button class="btn btn-claro btn-pequeno" data-action="ver-palavra">Ver a palavra de novo</button>';
    else acoes = '<p class="dica">Quando a turma terminar de falar, quem criou a sala chama a votação.</p>' +
      '<button class="btn btn-claro btn-pequeno" data-action="ver-palavra">Ver a palavra de novo</button>';
    return '<div class="tela tela-areia">' + topo("Hora de falar", null) + botaoCodigo() + barraPerspectiva() +
      '<div class="conteudo">' +
        '<p class="dica">Categoria: <strong>' + esc(r.categoria) + '</strong><br>' +
        'Cada um fala <strong>uma palavra</strong> ligada à palavra secreta. ' +
        'O impostor tenta descobrir qual é sem se entregar!</p>' +
        lequesHTML() +
      '</div><div class="rodape-acoes">' + acoes + '</div></div>';
  }
  if (ui.fase === "votacao") return telaVotacao();
  if (ui.fase === "palpite") return telaPalpite();
  if (ui.fase === "resultado") return telaResultado();
  return telaHome();
}

function segredoHTML(ehImpostor, palavra, categoria) {
  if (!ui.revelado) {
    return '<button class="carta-segredo fechado" data-action="revelar-toque">' +
      '<span class="interrogacao">?</span>' +
      '<span class="toque">Toque pra ver seu segredo</span></button>';
  }
  if (ehImpostor) {
    return '<button class="carta-segredo impostor" data-action="revelar-toque">' +
      '<span>' + emojiImg("detetive", "emoji-grande") + '</span>' +
      '<span class="palavra">Você é o impostor!</span>' +
      (ui.modo === "solo" ? '<span class="toque">Descubra a palavra ouvindo a turma.<br>Toque de novo pra esconder.</span></button>' : '<span class="toque">Descubra a palavra ouvindo a turma.<br>Toque pra esconder.</span></button>');
  }
  return '<button class="carta-segredo revelado" data-action="revelar-toque">' +
    '<span class="palavra">' + esc(palavra) + '</span>' +
    (ui.modo === "solo" ? '<span class="toque">Guarde segredo!<br>Toque de novo pra esconder.</span></button>' : '<span class="toque">Guarde segredo! Toque pra esconder.</span></button>');
}

function telaRevelar() {
  var r = ui.rodada;
  if (ui.modo === "solo") {
    var atual = jogadorPorId(r.ordem[ui.revelarIdx]);
    var ultimo = ui.revelarIdx >= r.ordem.length - 1;
    return '<div class="tela tela-areia">' + topo("Segredo", null) +
      '<div class="revelar-centro">' +
        (ui.rever ? '' : '<div class="progresso">' + (ui.revelarIdx + 1) + ' de ' + r.ordem.length + '</div>') +
        imgAvatar(atual, "avatar-grande") +
        '<p class="passe-nome">Passe o celular para<br>' + esc(atual.nome) + '</p>' +
        segredoHTML(segredoDe(atual.id).impostor, segredoDe(atual.id).palavra, r.categoria) +
        (ui.revelado
          ? '<button class="btn" data-action="revelar-proximo">' + (ui.rever ? "Esconder e voltar" : ultimo ? "Todos viram — começar!" : "Esconder e passar adiante") + '</button>'
          : '<p class="dica">Só ' + esc(atual.nome) + ' pode olhar agora.</p>') +
        (!ui.revelado && !ui.rever && ui.revelarIdx > 0
          ? '<button class="btn btn-claro btn-pequeno" data-action="revelar-anterior">← Voltar pro anterior (esqueceu a palavra?)</button>'
          : '') +
      '</div></div>';
  }
  var priv = ui.modo === "teste" ? segredoDe(ui.perspectiva) : ui.sala.privado;
  var eu = meuJogador();
  var viu = r.viu || {};
  var todos = todosViram();
  return '<div class="tela tela-areia' + (todos ? " brilha" : "") + '">' + topo("Seu segredo", null) + botaoCodigo() + barraPerspectiva() +
    '<div class="quem-viu">' + ui.jogadores.map(function (j) {
      return '<span class="viu-chip' + (viu[j.id] ? " sim" : "") + '">' + imgAvatar(j) +
        (viu[j.id] ? '<span class="viu-check">✓</span>' : '') + '</span>';
    }).join("") + '</div>' +
    '<p class="dica" style="margin:2px 0">' + (todos ? "Todos já viram! " + emojiImg("festa", "emoji-inline") :
      ui.jogadores.filter(function (j) { return viu[j.id]; }).length + " de " + ui.jogadores.length + " já viram o segredo.") + '</p>' +
    '<div class="revelar-centro">' +
      (eu ? imgAvatar(eu, "avatar-grande") : "") +
      (priv
        ? segredoHTML(priv.impostor, priv.palavra, priv.categoria)
        : '<p class="dica">Recebendo seu segredo…</p>') +
      (souAnfitriao()
        ? (todos
          ? '<button class="btn" data-action="ir-discussao">Todos viram — começar!</button>'
          : '<p class="dica">Esperando todo mundo ver o segredo pra começar…</p>')
        : '<p class="dica">Quando todo mundo tiver visto, quem criou a sala começa.</p>') +
    '</div></div>';
}

function telaVotacao() {
  var r = ui.rodada;
  if (ui.modo === "solo") {
    return '<div class="tela tela-areia">' + topo("Quem é o impostor?", null) +
      '<div class="conteudo"><p class="dica">A turma decide junta: toque em quem vocês acham que é o impostor.</p>' +
      '<div class="lista-jogadores">' + r.ordem.map(function (id) {
        var j = jogadorPorId(id);
        return '<button class="jogador' + (ui.votoSelecionado === id ? " selecionado" : "") +
          '" data-action="voto-solo" data-id="' + id + '">' + imgAvatar(j) +
          '<span class="nome">' + esc(j.nome) + '</span></button>';
      }).join("") + '</div></div>' +
      '<div class="rodape-acoes"><button class="btn" data-action="confirmar-voto-solo"' +
      (ui.votoSelecionado ? "" : " disabled") + '>Confirmar a acusação</button></div></div>';
  }
  var meuIdEfetivo = ui.votandoPor || (ui.modo === "teste" ? ui.perspectiva : ui.sala.meuId);
  var meuVoto = r.votos[meuIdEfetivo];
  var totalVotos = Object.keys(r.votos).length;
  var porQuem = ui.votandoPor ? jogadorPorId(ui.votandoPor) : null;
  return '<div class="tela tela-areia">' + topo(porQuem ? "Votando por " + porQuem.nome : "Quem é o impostor?", null) + botaoCodigo() + barraPerspectiva() +
    '<div class="conteudo"><div class="quem-viu">' + ui.jogadores.map(function (j) {
      var votou = !!r.votos[j.id];
      return '<span class="viu-chip' + (votou ? " sim" : "") + '">' + imgAvatar(j) +
        (votou ? '<span class="viu-check">✓</span>' : '') + '</span>';
    }).join("") + '</div><p class="dica">' + (porQuem ? "Escolha como se fosse " + esc(porQuem.nome) + ". " : "Vote em quem você acha que é o impostor. ") +
      totalVotos + ' de ' + ui.jogadores.length + ' já votaram.</p>' +
    '<div class="grade-votos cols-' + (ui.jogadores.length <= 6 ? 3 : ui.jogadores.length <= 12 ? 4 : 5) +
      (ui.jogadores.length > 15 ? " rolando" : "") + '">' + r.ordem.map(function (id) {
      var j = jogadorPorId(id);
      var eu = id === meuIdEfetivo;
      return '<button class="voto-card' + (meuVoto === id ? " selecionado" : "") + (eu ? " eu" : "") +
        '" data-action="voto-sala" data-id="' + id + '"' + (eu ? " disabled" : "") + '>' +
        imgAvatar(j) + '<span class="nome">' + esc(j.nome) + (eu ? " (você)" : "") + '</span>' +
        (meuVoto === id ? '<span class="selo">seu voto</span>' : '') + '</button>';
    }).join("") + '</div>' +
    (meuVoto ? '<p class="dica">Voto registrado! Você pode trocar até a votação encerrar.</p>' : '') +
    '<button class="btn" data-action="encerrar-votacao">Encerrar a votação</button>' +
    '<button class="btn btn-claro" style="margin-top:12px" data-action="sair-sala">Sair da sala</button>' +
    '</div></div>';
}

function telaPalpite() {
  var r = ui.rodada;
  var impostor = jogadorPorId(r.impostorId);
  var possoPalpitar = ui.modo === "solo" || ui.modo === "teste" || ui.sala.meuId === r.impostorId;
  return '<div class="tela tela-areia">' + topo("Descoberto!", null) + barraPerspectiva() +
    '<div class="conteudo"><div class="revelar-centro" style="padding-top:18px">' +
      '<div class="resultado-emoji">' + emojiImg("detetive", "emoji-grande") + '</div>' +
      (impostor ? imgAvatar(impostor, "avatar-grande") : "") +
      '<p class="passe-nome">' + esc(impostor ? impostor.nome : "") + ' era o impostor!</p>' +
      (possoPalpitar
        ? '<p class="dica">Última chance: qual era a palavra secreta da categoria <strong>' + esc(r.categoria) + '</strong>?</p>' +
          '<input id="palpite" class="campo" maxlength="40" placeholder="Escreva a palavra" autocomplete="off" value="' + esc(ui.palpiteTexto) + '">'
        : '<p class="dica">Agora o impostor tem uma chance de adivinhar a palavra secreta…</p>') +
    '</div></div>' +
    (possoPalpitar
      ? '<div class="rodape-acoes"><button class="btn" data-action="confirmar-palpite">Chutar essa palavra</button></div>'
      : '') +
  '</div>';
}

function telaResultado() {
  var r = ui.rodada;
  var impostores = (r.impostores || [r.impostorId]).map(jogadorPorId).filter(Boolean);
  var acusado = r.acusadoId ? jogadorPorId(r.acusadoId) : null;
  var descoberto = ehImpostor(r.acusadoId);
  var titulo, texto;
  if (r.empate) { titulo = "Empate na votação!"; texto = "Ninguém foi acusado, e " + (impostores.length > 1 ? "os impostores escaparam." : "o impostor escapou."); }
  else if (!descoberto) { titulo = "Acusaram a pessoa errada!"; texto = (acusado ? acusado.nome : "") + " não era " + (impostores.length > 1 ? "um dos impostores." : "o impostor."); }
  else { titulo = "A turma venceu!"; texto = impostores.length > 1 ? "Um dos impostores foi descoberto." : "O impostor foi descoberto."; }
  var acoes = "";
  if (souAnfitriao()) {
    acoes = '<button class="btn" data-action="nova-rodada">Nova rodada</button>' +
      '<button class="btn btn-claro btn-pequeno" data-action="encerrar">Encerrar o jogo</button>';
  } else {
    acoes = '<p class="dica">Esperando quem criou a sala chamar a próxima rodada…</p>';
  }
  var nomes = impostores.map(function (j) { return j.nome; }).join(", ");
  return '<div class="tela tela-areia">' + topo("Resultado", null) + barraPerspectiva() +
    '<div class="conteudo">' +
      '<div class="resultado-emoji">' + emojiImg(descoberto ? "trofeu" : "detetive", "emoji-grande") + '</div>' +
      '<div class="resultado-titulo">' + esc(titulo) + '</div>' +
      '<p class="dica">' + esc(texto) + '</p>' +
      '<div class="cartao texto-centro">' +
        '<div class="impostores-resultado">' + impostores.map(function (j) { return imgAvatar(j, "avatar-grande"); }).join("") + '</div>' +
        '<p style="font-size:20px;font-weight:900;margin:10px 0 2px">' + (impostores.length > 1 ? "Os impostores eram " : "O impostor era ") + esc(nomes) + '</p>' +
        '<p style="margin:2px 0">A palavra secreta era <strong style="font-size:22px">' + esc(r.palavra) + '</strong></p>' +
        (r.modo === "infiltrado" ? '<p style="margin:2px 0">A palavra do infiltrado era <strong>' + esc(r.palavraFalsa || "") + '</strong></p>' : '') +
      '</div>' +
      quemVotouHTML() +
      placarHTML() +
      estatisticasHTML() +
    '</div><div class="rodape-acoes rodape-frases">' + acoes + '</div></div>';
}

/* ---------- cada um no seu celular (sala via MQTT) ---------- */
var BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081/mqtt"];
function topicoSala(codigo) { return "impostor-da-praia/v" + PROTO + "/" + codigo; }
function gerarCodigo() {
  var letras = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  var c = "";
  for (var i = 0; i < 3; i++) c += letras[Math.floor(Math.random() * letras.length)];
  return c;
}
function telaSalaEntrada() {
  return '<div class="tela tela-areia">' + topo("Vários celulares", "voltar-home") +
    '<div class="conteudo">' +
      '<div class="cartao texto-centro">' +
        '<p style="font-size:19px;font-weight:800;margin:4px 0">Criar uma sala nova</p>' +
        '<p class="dica">Você escolhe seu personagem e recebe um código e um QR Code pra turma entrar.</p>' +
        '<button class="btn" data-action="criar-sala">Criar sala</button>' +
      '</div>' +
      '<div class="cartao texto-centro">' +
        '<p style="font-size:19px;font-weight:800;margin:4px 0">Entrar numa sala</p>' +
        '<p class="dica">Digite o código de 3 letras que aparece no celular de quem criou a sala.</p>' +
        '<input id="codigo-entrada" class="campo texto-centro" maxlength="3" placeholder="CÓDIGO" ' +
          'style="text-transform:uppercase;font-size:28px;font-weight:900;letter-spacing:6px" autocomplete="off" value="' + esc(ui.entradaCodigo) + '">' +
        '<div style="height:12px"></div>' +
        '<button class="btn btn-azul" data-action="entrar-sala">Entrar na sala</button>' +
      '</div>' +
    '</div></div>';
}
function telaLobby() {
  var s = ui.sala;
  var podeComecar = souAnfitriao() && jogadoresAtivos().length >= MIN_JOGADORES;
  return '<div class="tela tela-areia">' + topo("Sala da turma", "sair-sala") +
    '<div class="conteudo">' +
      '<p class="dica" style="margin-bottom:0">Código da sala</p>' +
      '<div class="codigo-sala">' + esc(s.codigo) + '</div>' +
      (ui.modo === "teste" ? '<p class="dica">' + emojiImg("teste", "emoji-inline") + ' Sala de teste: você controla todos os jogadores. Troque de personagem na barra de cima durante a partida pra ver o segredo e votar por cada um.</p>' : '<button class="mostrar-qr" data-action="ver-codigo">Mostrar QR Code</button>') +
      '<p class="dica">' +
        (ui.modo === "teste" ? emojiImg("teste", "emoji-inline") + " Sala teste" : (s.conectado ? "🟢 Conectado" : "🟡 Conectando…")) + ' · ' + ui.jogadores.length + ' na sala</p>' +
      '<div class="grade-lobby">' + ui.jogadores.map(function (j) {
        return '<div class="lobby-jogador">' + imgAvatar(j) +
          '<span class="pts">' + j.pontos + ' pts</span></div>';
      }).join("") + '</div>' +
      (ui.jogadores.length < MIN_JOGADORES
        ? '<p class="dica">É preciso pelo menos três pessoas para começar.</p>' : '') +
    '</div>' +
    '<div class="rodape-acoes">' +
      (souAnfitriao()
        ? '<button class="btn" data-action="lobby-comecar"' + (podeComecar ? "" : " disabled") + '>Escolher a categoria</button>' +
          '<button class="btn btn-claro btn-pequeno" data-action="abrir-ordem">Ordem de quem começa</button>'
        : '<p class="dica">Esperando quem criou a sala começar…</p>') +
    '</div></div>';
}
function desenharQR(el) {
  el = el || document.getElementById("qr");
  if (!el || !ui.sala || ui.modo === "teste" || typeof qrcode !== "function") return;
  try {
    var url = location.origin + location.pathname + "#sala=" + ui.sala.codigo;
    var qr = qrcode(0, "M");
    qr.addData(url);
    qr.make();
    el.innerHTML = qr.createImgTag(5, 8);
    var img = el.querySelector("img");
    if (img) { img.style.width = "190px"; img.style.height = "190px"; }
  } catch (e) { el.innerHTML = ""; }
}


/* ---------- sala resiliente: segredo fechado + copia local ---------- */
/* O segredo da rodada viaja CODIFICADO no estado que todos recebem e so e
   aberto na apuracao ou quando alguem assume o comando no meio da rodada.
   Nao e criptografia forte (quem tem o codigo da sala poderia decodificar
   inspecionando o trafego); e o "envelope fechado" aprovado, sem servidor. */
function chaveFechado() { return "impostor-da-praia:" + (ui.sala ? ui.sala.codigo : ""); }
function fecharSegredo() {
  var r = ui.rodada;
  if (!r) return null;
  if (!r.palavra && r.fechado) return r.fechado; // copia de convidado: repassa o envelope
  if (!r.palavra) return null;
  var dados = JSON.stringify({ palavra: r.palavra, palavraFalsa: r.palavraFalsa || null,
    impostores: r.impostores || [r.impostorId], impostorId: r.impostorId });
  var bytes = unescape(encodeURIComponent("IP1:" + dados));
  var chave = chaveFechado(), saida = "";
  for (var i = 0; i < bytes.length; i++) saida += String.fromCharCode(bytes.charCodeAt(i) ^ chave.charCodeAt(i % chave.length));
  return btoa(saida);
}
function abrirSegredoFechado() {
  var r = ui.rodada;
  if (!r) return false;
  if (r.palavra && (r.impostores || r.impostorId)) return true;
  if (!r.fechado) return false;
  try {
    var bytes = atob(r.fechado), chave = chaveFechado(), saida = "";
    for (var i = 0; i < bytes.length; i++) saida += String.fromCharCode(bytes.charCodeAt(i) ^ chave.charCodeAt(i % chave.length));
    var texto = decodeURIComponent(escape(saida));
    if (texto.indexOf("IP1:") !== 0) return false;
    var dados = JSON.parse(texto.slice(4));
    r.palavra = dados.palavra; r.palavraFalsa = dados.palavraFalsa;
    r.impostores = dados.impostores; r.impostorId = dados.impostorId;
    return true;
  } catch (e) { return false; }
}
/* copia completa da sala guardada neste celular: sobrevive a fechar o app
   e serve pra assumir/continuar se quem comandava sumir */
function salvarCopiaSala() {
  if (!ui.sala || ui.modo !== "sala") return;
  try {
    localStorage.setItem("impostor-sala-copia-" + ui.sala.codigo, JSON.stringify({
      quando: Date.now(), estado: estadoPublico()
    }));
  } catch (e) {}
}
function carregarCopiaSala(codigo) {
  try {
    var copia = JSON.parse(localStorage.getItem("impostor-sala-copia-" + codigo) || "null");
    if (!copia || !copia.estado || Date.now() - copia.quando > 6 * 60 * 60 * 1000) return null;
    return copia.estado;
  } catch (e) { return null; }
}
function aplicarCopiaLocal(estado) {
  ui.jogadores = estado.jogadores || [];
  ui.sala.epoca = estado.epoca || 0;
  ui.sala.anfitriaoId = estado.anfitriaoId || null;
  ui.sala.donoId = estado.donoId || ui.sala.donoId;
  ui.sala.donoPersonagem = estado.donoPersonagem || ui.sala.donoPersonagem;
  ui.ordemComeca = estado.ordemComeca || null;
  ui.ultimoComecaId = estado.ultimoComecaId || null;
  ui.rodada = estado.rodada || null;
  ui.fase = estado.fase || null;
  ui.tela = ui.rodada ? "jogo" : "lobby";
}
function conectarSala(codigo, anfitriao, meuJogadorDados, aoEntrar, opcoes) {
  var meuId = uid();
  ui.sala = {
    codigo: codigo, meuId: meuId, anfitriao: anfitriao,
    anfitriaoId: anfitriao ? meuId : null, epoca: 0,
    /* dono original: quem criou a sala; o comando volta pra essa pessoa se ela voltar */
    donoOriginal: !!(anfitriao || (opcoes && opcoes.donoOriginal)),
    donoId: anfitriao ? meuId : null,
    donoPersonagem: anfitriao && meuJogadorDados ? meuJogadorDados.personagem : null,
    minhaEscolha: meuJogadorDados || null,
    ultimoSinalAnfitriao: Date.now(),
    cliente: null, conectado: false, privado: null, brokerIdx: 0
  };
  ui._presenca = {}; ui._presenca[meuId] = Date.now();
  clearInterval(ui._migracaoTimer);
  ui._migracaoTimer = setInterval(verificarMigracao, 2000);
  ui.modo = "sala";
  ui.ordemComeca = null; ui.ultimoComecaId = null; ui.ordemRascunho = null;
  try { localStorage.setItem("impostor-ultima-sala", JSON.stringify({ codigo: codigo, escolha: meuJogadorDados, anfitriao: anfitriao, dono: ui.sala.donoOriginal, quando: Date.now() })); } catch (e) {}
  if (anfitriao) {
    ui.jogadores = [Object.assign({ id: meuId, pontos: 0, vezesImpostor: 0, escapou: 0, votosCertos: 0 }, meuJogadorDados)];
    ui.tela = "lobby";
  } else {
    ui.jogadores = [];
    ui.tela = "lobby";
    /* copia guardada neste celular: ja mostra a sala como ela estava;
       a confirmacao de que ela ainda existe vem do estado/resposta */
    var copia = carregarCopiaSala(codigo);
    if (copia) aplicarCopiaLocal(copia);
    ui.sala._respondeu = false;
    ui.sala._entradaTimer = setTimeout(function () {
      if (!ui.sala || ui.sala.codigo !== codigo || ui.sala._respondeu || jogadorPorId(meuId)) return;
      sairSala();
      ui.modo = null;
      ui.entradaCodigo = codigo;
      ui.tela = "sala-entrada";
      render();
      toast("Sala não encontrada ou todos saíram dela.", 6000);
    }, 8000);
  }
  render();

  function ligar() {
    if (!ui.sala || ui.sala.codigo !== codigo) return;
    var cliente = mqtt.connect(BROKERS[ui.sala.brokerIdx % BROKERS.length], {
      clientId: "impostor-" + meuId, clean: true, connectTimeout: 8000, reconnectPeriod: 3000
    });
    ui.sala.cliente = cliente;
    cliente.on("connect", function () {
      if (!ui.sala) return;
      ui.sala.conectado = true;
      cliente.subscribe(topicoSala(codigo) + "/estado");
      cliente.subscribe(topicoSala(codigo) + "/acao");
      cliente.subscribe(topicoSala(codigo) + "/jogador/" + meuId);
      if (ui.sala.anfitriao) { transmitirEstado(); if (ui.rodada) enviarPrivados(); }
      else {
        pedirEntrada();
        /* reconexao robusta: pede o estado atualizado a quem estiver na sala */
        publicar(topicoSala(codigo) + "/acao", { tipo: "pedir-estado", de: meuId });
      }
      /* presenca de todos (inclusive de quem comanda): e o heartbeat da sala */
      clearInterval(ui.sala._presencaTimer);
      ui.sala._presencaTimer = setInterval(function () {
        if (ui.sala) publicar(topicoSala(codigo) + "/acao", { tipo: "presenca", de: meuId });
      }, 5000);
      render();
    });
    cliente.on("message", function (topico, payload) {
      var msg;
      try { msg = JSON.parse(payload.toString()); } catch (e) { return; }
      if (!msg || msg.proto !== PROTO) return;
      if (topico.endsWith("/acao")) {
        if (ui.sala && ui.sala.anfitriao) receberAcao(msg);
        else receberAcaoConvidado(msg);
      }
      else if (topico.endsWith("/estado")) receberEstado(msg);
      else if (topico.endsWith("/jogador/" + meuId)) receberPrivado(msg);
    });
    cliente.on("close", function () { if (ui.sala) { ui.sala.conectado = false; render(); } });
    cliente.on("error", function () {
      /* nao troca de servidor: todos da sala precisam estar no mesmo */
      if (ui.sala) { ui.sala.conectado = false; render(); }
    });
  }
  function pedirEntrada() {
    publicar(topicoSala(codigo) + "/acao", {
      tipo: "entrar", de: meuId, jogador: meuJogadorDados, dono: !!(ui.sala && ui.sala.donoOriginal)
    });
    if (aoEntrar) aoEntrar();
    ui.sala._pedidoTimer = setInterval(function () {
      if (!ui.sala || jogadorPorId(meuId)) { clearInterval(ui.sala && ui.sala._pedidoTimer); return; }
      publicar(topicoSala(codigo) + "/acao", { tipo: "entrar", de: meuId, jogador: meuJogadorDados, dono: !!(ui.sala && ui.sala.donoOriginal) });
    }, 4000);
  }
  ligar();
  if (!ui._onlineHandler) {
    ui._onlineHandler = true;
    window.addEventListener("online", function () {
      if (ui.sala && ui.sala.cliente && !ui.sala.conectado) {
        try { ui.sala.cliente.reconnect(); } catch (e) {}
      }
    });
  }
}
function aguardarServidor(texto) {
  var el = document.getElementById("aguardando");
  if (!el) { el = document.createElement("div"); el.id = "aguardando"; document.body.appendChild(el); }
  el.textContent = texto || "Aguardando resposta…";
  el.classList.add("visivel");
  clearTimeout(ui._aguardandoTimer);
  ui._aguardandoTimer = setTimeout(function () {
    el.classList.remove("visivel");
    toast("A conexão está fraca. Confira a internet e tente de novo.");
  }, 10000);
}
function pararAguardar() {
  clearTimeout(ui._aguardandoTimer);
  var el = document.getElementById("aguardando");
  if (el) el.classList.remove("visivel");
}
function publicarAcaoConvidado(msg) {
  ui._pendentes = (ui._pendentes || []).filter(function (a) { return a.tipo !== msg.tipo || a.por !== msg.por; });
  ui._pendentes.push(msg);
  publicar(topicoSala(ui.sala.codigo) + "/acao", msg);
}
function publicar(topico, msg, retido) {
  if (!ui.sala || !ui.sala.cliente) return;
  msg.proto = PROTO;
  try { ui.sala.cliente.publish(topico, JSON.stringify(msg), { qos: 1, retain: !!retido }); } catch (e) {}
}
function estadoPublico() {
  var r = ui.rodada;
  if (r) {
    var ids = {}; ui.jogadores.forEach(function (j) { ids[j.id] = true; });
    ["viu", "votos"].forEach(function (campo) {
      if (r[campo]) Object.keys(r[campo]).forEach(function (id) { if (!ids[id]) delete r[campo][id]; });
    });
  }
  return {
    tipo: "estado", quando: Date.now(), anfitriaoId: ui.sala.anfitriaoId, epoca: ui.sala.epoca || 0,
    donoId: ui.sala.donoId || null, donoPersonagem: ui.sala.donoPersonagem || null,
    ordemComeca: ordemComecaNormalizada(), ultimoComecaId: ui.ultimoComecaId || null,
    jogadores: ui.jogadores, tela: ui.tela, fase: ui.fase,
    rodada: r ? {
      categoria: r.categoria, modo: r.modo || "classico", ordem: r.ordem, votos: r.votos, viu: r.viu || {}, comecaId: r.comecaId || null,
      acusadoId: ui.fase === "palpite" || ui.fase === "resultado" ? r.acusadoId : null,
      empate: r.empate,
      palavra: ui.fase === "resultado" ? r.palavra : null,
      palavraFalsa: ui.fase === "resultado" ? (r.palavraFalsa || null) : null,
      impostores: ui.fase === "resultado" ? (r.impostores || [r.impostorId]) : null,
      impostorId: ui.fase === "resultado" ? r.impostorId : null,
      palpite: ui.fase === "resultado" ? r.palpite : null,
      pontosRodada: r.pontosRodada,
      fechado: ui.fase === "resultado" ? null : fecharSegredo()
    } : null
  };
}
function transmitirEstado() {
  if (!ui.sala || !ui.sala.anfitriao) return;
  publicar(topicoSala(ui.sala.codigo) + "/estado", estadoPublico(), true);
  salvarCopiaSala();
}
function enviarPrivados() {
  if (!ui.rodada || !abrirSegredoFechado()) return;
  ui.jogadores.forEach(function (j) {
    var seg = segredoDe(j.id);
    publicar(topicoSala(ui.sala.codigo) + "/jogador/" + j.id, {
      tipo: "segredo", impostor: seg.impostor, palavra: seg.palavra, categoria: seg.categoria
    }, true);
  });
  ui.sala.privado = segredoDe(ui.sala.meuId);
}
function receberEstado(msg) {
  if (!ui.sala) return;
  if (msg.anfitriaoId === ui.sala.meuId) return; // meu proprio estado
  var epocaMsg = msg.epoca || 0;
  if (epocaMsg < (ui.sala.epoca || 0)) return; // estado de uma dona antiga
  if (ui.sala.anfitriao && epocaMsg < (ui.sala.epoca || 0)) return;
  if (ui.sala.anfitriao && epocaMsg === (ui.sala.epoca || 0) &&
      !(epocaMsg > 0 && msg.anfitriaoId < ui.sala.meuId)) return; // eu comando; empate resolve pelo menor id
  if (msg.quando && Date.now() - msg.quando > 6 * 60 * 60 * 1000) return; // estado retido velho
  pararAguardar();
  ui.sala._respondeu = true;
  var trocouComando = ui.sala.anfitriaoId && msg.anfitriaoId !== ui.sala.anfitriaoId && !msg.copia;
  ui.sala.anfitriao = false; // epoca maior: outra pessoa assumiu, eu viro jogador comum
  ui.sala.epoca = epocaMsg;
  ui.sala.anfitriaoId = msg.anfitriaoId;
  /* estado-copia de um convidado nao prova que quem comanda esta vivo */
  if (!msg.copia) ui.sala.ultimoSinalAnfitriao = Date.now();
  /* quem e o dono original (salas antigas: primeira pessoa da lista) */
  var listaMsg = msg.jogadores || [];
  ui.sala.donoId = msg.donoId || (listaMsg[0] && listaMsg[0].id) || ui.sala.donoId;
  ui.sala.donoPersonagem = msg.donoPersonagem || (listaMsg[0] && listaMsg[0].personagem) || ui.sala.donoPersonagem;
  if (trocouComando) {
    var novaDona = listaMsg.find(function (j) { return j.id === msg.anfitriaoId; });
    var nomeNova = novaDona ? novaDona.nome : "outra pessoa";
    if (msg.anfitriaoId && msg.anfitriaoId === ui.sala.donoId) {
      toast("O comando da sala voltou pra " + nomeNova + ", quem criou a sala.", 6000);
    } else {
      toast("Quem comandava a sala saiu. Agora quem comanda é " + nomeNova + ".", 6000);
    }
  }
  ui.jogadores = msg.jogadores || [];
  if ("ordemComeca" in msg) ui.ordemComeca = msg.ordemComeca || null;
  if ("ultimoComecaId" in msg) ui.ultimoComecaId = msg.ultimoComecaId || null;
  if (msg.rodada) {
    var anterior = ui.rodada || {};
    ui.rodada = Object.assign({}, anterior, msg.rodada);
    /* nao apaga segredo ja aberto aqui com o null do estado publico */
    if (!msg.rodada.palavra && anterior.palavra) {
      ui.rodada.palavra = anterior.palavra;
      ui.rodada.palavraFalsa = anterior.palavraFalsa;
      ui.rodada.impostores = anterior.impostores;
      ui.rodada.impostorId = anterior.impostorId;
    }
    if (msg.fase === "revelar" && ui.fase !== "revelar") { ui.revelado = false; ui._brilhou = false; }
    var entrouDiscussao = msg.fase === "discussao" && ui.fase !== "discussao";
    ui.fase = msg.fase;
    ui.tela = "jogo";
    if (msg.fase === "votacao" && ui._meuVoto && ui.rodada.votos[ui.sala.meuId] !== ui._meuVoto) {
      ui.rodada.votos[ui.sala.meuId] = ui._meuVoto;
      publicar(topicoSala(ui.sala.codigo) + "/acao", { tipo: "votar", de: ui.sala.meuId, alvo: ui._meuVoto });
    }
    conferirTodosViram();
    if (entrouDiscussao) setTimeout(mostrarQuemComeca, 50);
    if (ui.rodada && !ui.sala.privado && ui.fase !== "resultado") {
      publicar(topicoSala(ui.sala.codigo) + "/acao", { tipo: "pedir-segredo", de: ui.sala.meuId });
    }
  } else {
    ui.sala.privado = null;
    ui.rodada = null;
    ui.fase = null;
    ui.tela = "lobby";
  }
  salvarCopiaSala();
  /* acoes feitas enquanto quem comandava estava fora: reenvia pra nova dona */
  if (trocouComando && ui._pendentes && ui._pendentes.length) {
    var pendentes = ui._pendentes; ui._pendentes = [];
    pendentes.forEach(function (a) { publicar(topicoSala(ui.sala.codigo) + "/acao", a); });
  }
  render();
  /* dono original voltou: o comando volta pra ele automaticamente */
  var euNaSala = jogadorPorId(ui.sala.meuId);
  var souDono = !!euNaSala && msg.anfitriaoId !== ui.sala.meuId &&
    (ui.sala.donoId === ui.sala.meuId ||
     (ui.sala.donoOriginal && euNaSala.personagem === ui.sala.donoPersonagem));
  if (souDono) retomarComandoDono();
}
function receberPrivado(msg) {
  pararAguardar();
  if (msg.tipo === "segredo") {
    ui.sala.privado = { impostor: msg.impostor, palavra: msg.palavra, categoria: msg.categoria };
    render();
  } else if (msg.tipo === "recusado") {
    var codigo = ui.sala.codigo;
    toast(msg.motivo || "Esse usuário já foi selecionado. Escolha outro!");
    sairSala();
    ui.entradaCodigo = codigo;
    ui.tela = "sala-entrada";
    render();
    abrirSeletor({
      ocupados: [], online: true,
      aoConfirmar: function (escolha) { conectarSala(codigo, false, escolha); }
    });
  }
}
/* ---------- passagem automatica de comando ---------- */
var MIGRACAO_TIMEOUT = 12000; // sem sinal de quem comanda por 12s, a sala elege outra dona
function receberAcaoConvidado(msg) {
  if (!ui.sala) return;
  if (msg.tipo === "presenca") {
    ui._presenca = ui._presenca || {};
    ui._presenca[msg.de] = Date.now();
    if (msg.de === ui.sala.anfitriaoId) ui.sala.ultimoSinalAnfitriao = Date.now();
  } else if (msg.tipo === "anfitriao-saiu" && msg.de === ui.sala.anfitriaoId) {
    ui.sala.ultimoSinalAnfitriao = 0;
    verificarMigracao();
  } else if (msg.tipo === "sala-viva" && msg.para === ui.sala.meuId) {
    /* alguem da sala respondeu: nao e sala vazia, espera a aceitacao */
    ui.sala._respondeu = true;
  } else if ((msg.tipo === "entrar" || msg.tipo === "pedir-estado") && msg.de !== ui.sala.meuId && jogadorPorId(ui.sala.meuId)) {
    /* qualquer pessoa ativa da sala responde, nao so quem comanda:
       manda a copia do estado e avisa que a sala esta viva */
    var agora = Date.now();
    if (!ui.sala._ultimaCopia || agora - ui.sala._ultimaCopia > 2000) {
      ui.sala._ultimaCopia = agora;
      var copia = estadoPublico(); copia.copia = true;
      publicar(topicoSala(ui.sala.codigo) + "/estado", copia, false);
    }
    publicar(topicoSala(ui.sala.codigo) + "/acao", { tipo: "sala-viva", de: ui.sala.meuId, para: msg.de });
    /* quem comandava sumiu e alguem quer entrar: elege ja, sem esperar o timeout */
    if (msg.tipo === "entrar" && !jogadorPorId(msg.de) &&
        agora - (ui.sala.ultimoSinalAnfitriao || 0) > 5000) {
      ui._entradaPendente = msg;
      verificarMigracao(true);
    }
  }
}
function verificarMigracao(forcada) {
  if (!ui.sala || ui.modo !== "sala" || ui.sala.anfitriao) return;
  if (!jogadorPorId(ui.sala.meuId)) {
    /* dono original voltando pra uma sala sem ninguem comandando (ninguem migrou):
       reassume com a lista guardada no estado, recuperando o proprio lugar */
    if (ui.jogadores.length && Date.now() - (ui.sala.ultimoSinalAnfitriao || 0) >= MIGRACAO_TIMEOUT) {
      var entradaDono = jogadorPorId(ui.sala.donoId) ||
        ui.jogadores.find(function (j) { return j.personagem === ui.sala.donoPersonagem; });
      if (entradaDono && ui.sala.minhaEscolha &&
          entradaDono.personagem === ui.sala.minhaEscolha.personagem &&
          (ui.sala.donoOriginal || entradaDono === ui.jogadores[0])) {
        var antigoId = entradaDono.id;
        entradaDono.id = ui.sala.meuId;
        if (ui.ordemComeca) ui.ordemComeca = ui.ordemComeca.map(function (x) { return x === antigoId ? ui.sala.meuId : x; });
        if (ui.ultimoComecaId === antigoId) ui.ultimoComecaId = ui.sala.meuId;
        delete entradaDono.inativo;
        ui.sala.donoId = ui.sala.meuId;
        if (ui.rodada) {
          if (ui.rodada.votos && ui.rodada.votos[antigoId]) { ui.rodada.votos[ui.sala.meuId] = ui.rodada.votos[antigoId]; delete ui.rodada.votos[antigoId]; }
          if (ui.rodada.viu && ui.rodada.viu[antigoId]) { ui.rodada.viu[ui.sala.meuId] = true; delete ui.rodada.viu[antigoId]; }
        }
        retomarComandoDono(true);
      }
    }
    return; // ainda nao entrei na sala
  }
  if (!forcada && Date.now() - (ui.sala.ultimoSinalAnfitriao || 0) < MIGRACAO_TIMEOUT) return;
  /* eleicao deterministica: primeira pessoa ativa na ordem da sala (fora quem comandava) */
  var agora = Date.now();
  var eleita = ui.jogadores.find(function (j) {
    if (j.id === ui.sala.anfitriaoId) return false;
    if (j.id === ui.sala.meuId) return true;
    return ui._presenca && (agora - (ui._presenca[j.id] || 0) < 5000);
  });
  if (eleita && eleita.id === ui.sala.meuId) assumirComando();
}
function assumirComando() {
  if (!ui.sala || ui.sala.anfitriao) return;
  ui.sala.anfitriaoAnteriorId = ui.sala.anfitriaoId;
  var antiga = jogadorPorId(ui.sala.anfitriaoId);
  if (antiga) antiga.inativo = true; // fica na lista p/ recuperar pontos, fora das rodadas
  /* o dono original continua sendo quem criou, mesmo com outra pessoa comandando */
  if (!ui.sala.donoId && antiga) { ui.sala.donoId = antiga.id; ui.sala.donoPersonagem = antiga.personagem; }
  if (!ui.sala.donoId && ui.jogadores[0]) { ui.sala.donoId = ui.jogadores[0].id; ui.sala.donoPersonagem = ui.jogadores[0].personagem; }
  ui.sala.anfitriao = true;
  ui.sala.anfitriaoId = ui.sala.meuId;
  ui.sala.epoca = (ui.sala.epoca || 0) + 1;
  ui.sala.ultimoSinalAnfitriao = Date.now();
  if (ui.sala._pedidoTimer) clearInterval(ui.sala._pedidoTimer);
  ui._presenca = ui._presenca || {};
  ui._presenca[ui.sala.meuId] = Date.now();
  /* jogadores, pontos e a RODADA ficam: o segredo fechado que todos
     guardam e aberto aqui e a turma termina a rodada normalmente.
     So cancela se nao houver envelope (sala de versao antiga). */
  var continuaRodada = !!(ui.fase && ui.fase !== "resultado" && ui.rodada && abrirSegredoFechado());
  if (ui.fase && ui.fase !== "resultado" && !continuaRodada) {
    ui.rodada = null;
    ui.fase = null;
    ui.sala.privado = null;
  }
  ui.tela = ui.fase ? "jogo" : "lobby";
  var euAssumindo = jogadorPorId(ui.sala.meuId);
  var souDonoAssumindo = ui.sala.donoId === ui.sala.meuId ||
    (ui.sala.donoOriginal && euAssumindo && euAssumindo.personagem === ui.sala.donoPersonagem);
  if (souDonoAssumindo) { ui.sala.donoId = ui.sala.meuId; ui.sala.donoOriginal = true; }
  try {
    var u = JSON.parse(localStorage.getItem("impostor-ultima-sala") || "null");
    if (u && u.codigo === ui.sala.codigo) { u.anfitriao = true; u.dono = !!souDonoAssumindo; u.quando = Date.now(); localStorage.setItem("impostor-ultima-sala", JSON.stringify(u)); }
  } catch (e) {}
  if (continuaRodada) {
    enviarPrivados();
    if (ui.fase === "votacao" && Object.keys(ui.rodada.votos || {}).length >= participantesRodada().length) apurarVotos();
  }
  transmitirEstado();
  if (ui._entradaPendente) { var pend = ui._entradaPendente; ui._entradaPendente = null; receberAcao(pend); }
  if (souDonoAssumindo) {
    toast("Você voltou! O comando da sala voltou pra você" + (euAssumindo ? ", " + euAssumindo.nome : "") + ".", 6000);
  } else {
    toast("Quem comandava a sala saiu. Agora quem comanda é você" + (euAssumindo ? ", " + euAssumindo.nome : "") + ".", 6000);
  }
  render();
}
/* dono original voltou: publica epoca maior assumindo; quem comandava cede ao ver a epoca */
function retomarComandoDono(anteriorSaiu) {
  if (!ui.sala || ui.sala.anfitriao) return;
  ui.sala.anfitriaoAnteriorId = ui.sala.anfitriaoId;
  var anterior = jogadorPorId(ui.sala.anfitriaoId);
  if (anterior && anteriorSaiu) anterior.inativo = true; // so marca quem realmente saiu
  ui.sala.anfitriao = true;
  ui.sala.anfitriaoId = ui.sala.meuId;
  ui.sala.donoOriginal = true;
  ui.sala.donoId = ui.sala.meuId;
  var eu = jogadorPorId(ui.sala.meuId);
  if (eu) { delete eu.inativo; ui.sala.donoPersonagem = eu.personagem; }
  ui.sala.epoca = (ui.sala.epoca || 0) + 1;
  ui.sala.ultimoSinalAnfitriao = Date.now();
  if (ui.sala._pedidoTimer) clearInterval(ui.sala._pedidoTimer);
  ui._presenca = ui._presenca || {};
  ui._presenca[ui.sala.meuId] = Date.now();
  /* rodada em curso continua: o segredo fechado guardado em todos os
     celulares e aberto aqui; so cancela sem envelope (versao antiga) */
  var continuaRodada = !!(ui.fase && ui.fase !== "resultado" && ui.rodada && abrirSegredoFechado());
  if (ui.fase && ui.fase !== "resultado" && !continuaRodada) {
    ui.rodada = null;
    ui.fase = null;
    ui.sala.privado = null;
  }
  ui.tela = ui.fase ? "jogo" : "lobby";
  try {
    var u = JSON.parse(localStorage.getItem("impostor-ultima-sala") || "null");
    if (u && u.codigo === ui.sala.codigo) { u.anfitriao = true; u.dono = true; u.quando = Date.now(); localStorage.setItem("impostor-ultima-sala", JSON.stringify(u)); }
  } catch (e) {}
  if (continuaRodada) {
    enviarPrivados();
    if (ui.fase === "votacao" && Object.keys(ui.rodada.votos || {}).length >= participantesRodada().length) apurarVotos();
  }
  transmitirEstado();
  toast("Você voltou! O comando da sala voltou pra você" + (eu ? ", " + eu.nome : "") + ".", 6000);
  render();
}
function receberAcao(msg) {
  if (!ui.sala || !ui.sala.anfitriao) return;
  if (msg.tipo === "presenca") {
    ui._presenca = ui._presenca || {};
    ui._presenca[msg.de] = Date.now();
    return;
  }
  if (msg.tipo === "pedir-estado") { transmitirEstado(); return; }
  if (msg.tipo === "sala-viva") return;
  if (msg.tipo === "entrar") {
    if (jogadorPorId(msg.de)) { transmitirEstado(); return; }
    if (ui.jogadores.length >= MAX_JOGADORES) {
      publicar(topicoSala(ui.sala.codigo) + "/jogador/" + msg.de,
        { tipo: "recusado", motivo: "A sala já está cheia." });
      return;
    }
    var dados = msg.jogador || {};
    var p = personagem(dados.personagem);
    var existente = ui.jogadores.find(function (j) { return j.personagem === dados.personagem; });
    var ativo = existente && existente.id !== ui.sala.anfitriaoAnteriorId && (existente.id === ui.sala.meuId || (ui._presenca && (Date.now() - (ui._presenca[existente.id] || 0) < 5000)));
    var ehDonoVoltando = !!existente && ((ui.sala.donoId && existente.id === ui.sala.donoId) ||
      (msg.dono && ui.sala.donoPersonagem && dados.personagem === ui.sala.donoPersonagem && existente.personagem === ui.sala.donoPersonagem));
    if (existente && (!p.generico || ehDonoVoltando) && ativo) {
      publicar(topicoSala(ui.sala.codigo) + "/jogador/" + msg.de,
        { tipo: "recusado", motivo: "Outra pessoa já escolheu esse personagem. Escolha outro!" });
      return;
    }
    if (existente && (!p.generico || ehDonoVoltando)) {
      // voltou pra sala: recupera o lugar, votos e segredo
      var antigo = existente.id;
      existente.id = msg.de;
      if (ehDonoVoltando || antigo === ui.sala.donoId) ui.sala.donoId = msg.de;
      delete existente.inativo;
      if (ui.ordemComeca) ui.ordemComeca = ui.ordemComeca.map(function (x) { return x === antigo ? msg.de : x; });
      if (ui.ultimoComecaId === antigo) ui.ultimoComecaId = msg.de;
      if (ui.rodada && ui.rodada.comecaId === antigo) ui.rodada.comecaId = msg.de;
      if (ui.rodada) {
        if (ui.rodada.votos[antigo]) { ui.rodada.votos[msg.de] = ui.rodada.votos[antigo]; delete ui.rodada.votos[antigo]; }
        if (ui.rodada.viu && ui.rodada.viu[antigo]) { ui.rodada.viu[msg.de] = true; delete ui.rodada.viu[antigo]; }
        ui.rodada.ordem = ui.rodada.ordem.map(function (id) { return id === antigo ? msg.de : id; });
        if (ui.rodada.impostorId === antigo) ui.rodada.impostorId = msg.de;
        if (ui.rodada.impostores) ui.rodada.impostores = ui.rodada.impostores.map(function (x) { return x === antigo ? msg.de : x; });
        if (ui.rodada.acusadoId === antigo) ui.rodada.acusadoId = msg.de;
        enviarPrivados();
      }
      transmitirEstado();
      render();
      return;
    }
    if (!p.generico && ui.jogadores.some(function (j) { return j.personagem === dados.personagem; })) {
      publicar(topicoSala(ui.sala.codigo) + "/jogador/" + msg.de,
        { tipo: "recusado", motivo: "Esse personagem já está na sala. Escolha outro!" });
      return;
    }
    if (ui.jogadores.some(function (j) { return j.cor === dados.cor; })) {
      dados.cor = corAleatoria(ui.jogadores);   // cor repetida: sorteia outra
    }
    ui.jogadores.push({
      id: msg.de, nome: String(dados.nome || "Jogador").slice(0, 20),
      personagem: dados.personagem, cor: dados.cor, pontos: 0, vezesImpostor: 0, escapou: 0, votosCertos: 0
    });
    if (ui.ordemComeca && ui.ordemComeca.indexOf(msg.de) < 0) ui.ordemComeca.push(msg.de);
    transmitirEstado();
    render();
  } else if (msg.tipo === "pedir-segredo" && ui.rodada) {
    enviarPrivados();
  } else if (msg.tipo === "viu" && ui.fase === "revelar") {
    if (jogadorPorId(msg.de)) {
      ui.rodada.viu = ui.rodada.viu || {};
      ui.rodada.viu[msg.de] = true;
      conferirTodosViram();
      transmitirEstado();
      render();
    }
  } else if (msg.tipo === "votar" && ui.fase === "votacao") {
    if (jogadorPorId(msg.de) && jogadorPorId(msg.alvo) && msg.alvo !== msg.de) {
      ui.rodada.votos[msg.de] = msg.alvo;
      if (Object.keys(ui.rodada.votos).length >= participantesRodada().length) apurarVotos();
      transmitirEstado();
      render();
    }
  } else if (msg.tipo === "votar-por" && ui.fase === "votacao") {
    if (jogadorPorId(msg.de) && jogadorPorId(msg.por) && jogadorPorId(msg.alvo) && msg.alvo !== msg.por) {
      ui.rodada.votos[msg.por] = msg.alvo;
      if (Object.keys(ui.rodada.votos).length >= participantesRodada().length) apurarVotos();
      transmitirEstado();
      render();
    }
  } else if (msg.tipo === "palpite" && ui.fase === "palpite") {
    if (msg.de === ui.rodada.impostorId) {
      ui.rodada.palpite = String(msg.texto || "").slice(0, 40);
      finalizarRodada();
      transmitirEstado();
      render();
    }
  } else if (msg.tipo === "sair") {
    ui.jogadores = ui.jogadores.filter(function (j) { return j.id !== msg.de; });
    if (ui.ordemComeca) ui.ordemComeca = ui.ordemComeca.filter(function (x) { return x !== msg.de; });
    if (ui.rodada && ui.jogadores.length) {
      ui.rodada.impostores = (ui.rodada.impostores || [ui.rodada.impostorId]).filter(function (id) { return jogadorPorId(id); });
      var alvoQtd = Math.min(ui.qtdImpostores || 1, ui.jogadores.length - 1);
      while (ui.rodada.impostores.length < Math.max(1, alvoQtd)) {
        var livres = ui.jogadores.filter(function (j) { return ui.rodada.impostores.indexOf(j.id) < 0; });
        if (!livres.length) break;
        var novo = livres[Math.floor(Math.random() * livres.length)];
        ui.rodada.impostores.push(novo.id);
        garantirStats(novo); novo.vezesImpostor++;
      }
      ui.rodada.impostorId = ui.rodada.impostores[0];
      enviarPrivados();
    }
    transmitirEstado();
    render();
  }
}
function sairSala() {
  if (ui.sala) {
    if (ui.sala.anfitriao) publicar(topicoSala(ui.sala.codigo) + "/acao", { tipo: "anfitriao-saiu", de: ui.sala.meuId });
    else publicar(topicoSala(ui.sala.codigo) + "/acao", { tipo: "sair", de: ui.sala.meuId });
    if (ui.sala._pedidoTimer) clearInterval(ui.sala._pedidoTimer);
    if (ui.sala._entradaTimer) clearTimeout(ui.sala._entradaTimer);
    if (ui.sala._presencaTimer) clearInterval(ui.sala._presencaTimer);
    clearInterval(ui._migracaoTimer);
    if (ui.sala.cliente) { try { ui.sala.cliente.end(true); } catch (e) {} }
  }
  ui.sala = null;
  ui.jogadores = [];
  ui.rodada = null;
  ui.fase = null;
  ui.ordemComeca = null; ui.ultimoComecaId = null; ui.ordemRascunho = null;
}

/* ---------- como jogar ---------- */
function abrirComoJogar() {
  document.getElementById("modal").innerHTML =
    '<div class="modal-fundo"><div class="modal-caixa"><h3>Como jogar</h3>' +
    '<button class="btn preview-acao video-botao" data-action="ver-video">' +
      '<span class="video-icone">' +
        (window.__CONCHAS && window.__CONCHAS.conch ? '<img class="preview-icone" alt="" src="' + window.__CONCHAS.conch + '">' : '') +
        '<span class="video-play-caixa" aria-hidden="true"><span class="video-play-tri"></span></span>' +
      '</span>' +
      '<span class="preview-texto">Assistir ao vídeo: como jogar</span>' +
    '</button>' +
    '<div class="modal-conteudo regras">' +
      '<p>' + emojiImg("praia", "emoji-inline") + ' A turma escolhe uma <strong>categoria</strong> e o jogo sorteia uma <strong>palavra secreta</strong>. Todo mundo vê a palavra — menos o <strong>impostor</strong>, que só sabe a categoria.</p>' +
      '<p>' + emojiImg("fala", "emoji-inline") + ' Na ordem da tela, cada um fala <strong>uma palavra</strong> ligada à palavra secreta, sem entregar o jogo. O impostor escuta e tenta descobrir qual é a palavra, falando algo que combine sem dar bandeira.</p>' +
      '<p>' + emojiImg("voto", "emoji-inline") + ' Depois a turma <strong>vota</strong> em quem acha que é o impostor. Se votarem na pessoa errada, o impostor vence.</p>' +
      '<p>' + emojiImg("trofeu", "emoji-inline") + ' <strong>Pontos:</strong> quem votar num impostor ganha <strong>2 pontos</strong>. Se o impostor escapar (votação errada ou empate), ele ganha <strong>4 pontos</strong>. Voto errado não ganha nada.</p>' +
      '<p>' + emojiImg("detetive", "emoji-inline") + ' <strong>Modo Infiltrado:</strong> o impostor recebe outra palavra parecida e nem sabe que é o impostor. Dá pra escolher de 1 a 3 impostores.</p>' +
      '<p>' + emojiImg("tecnologia", "emoji-inline") + ' <strong>Vários celulares:</strong> uma pessoa cria a sala e a turma entra pelo código ou pelo QR Code.</p>' +
      '<p>🔄 <strong>Um celular:</strong> o celular passa de mão em mão — cada um toca pra ver seu segredo, toca de novo pra esconder e passa pra próxima pessoa.</p>' +
      '<p>' + emojiImg("paleta", "emoji-inline") + ' Quem escolher um <strong>personagem genérico</strong> escreve o próprio nome; a cor de cada jogador é sorteada automaticamente e pinta um detalhe da roupa do genérico.</p>' +
    '</div>' +
    '<div class="rodape-acoes"><button class="btn" data-action="fechar-modal">Entendi!</button></div>' +
    '</div></div>';
}


/* ---------- v106: vídeo "como jogar" (igual aos outros jogos) ----------
   Embutido em base64 em video-parte-1.js … video-parte-8.js,
   baixado sob demanda só ao tocar em "Assistir ao vídeo".
   Girar o aparelho pausa o vídeo na hora (regra do Alexandre).
   Fechar volta ao Como jogar. */
var VIDEO_PARTES = 8;
function videoFecharHtml() {
  return '<button class="video-fechar" type="button" data-action="fechar-video" aria-label="Fechar o vídeo">✕</button>';
}
function abrirVideo() {
  ui.videoAberto = true;
  var modal = document.getElementById("modal");
  if (ui.videoBlobUrl) { mostrarVideo(); return; }
  modal.innerHTML = '<div class="video-fundo">' + videoFecharHtml() +
    '<p class="video-preparando" role="status">Preparando o vídeo… <span class="video-preparando-pct">0%</span></p>' +
    '<div class="video-preparando-trilho"><span class="video-preparando-barra" style="width:0%"></span></div></div>';
  if (!ui.videoCarregando) {
    var cadeia = Promise.resolve();
    for (var i = 0; i < VIDEO_PARTES; i++) {
      (function (indice) {
        cadeia = cadeia.then(function () {
          return fetch("video-parte-" + (indice + 1) + ".js?v=" + VERSAO_ATUAL)
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
            .then(function (texto) {
              var s = document.createElement("script");
              s.textContent = texto; document.body.appendChild(s); s.remove();
              if (!window.IMPOSTOR_VIDEO_PARTES || !window.IMPOSTOR_VIDEO_PARTES[indice]) throw new Error("parte vazia");
              var pct = Math.round((indice + 1) / VIDEO_PARTES * 100);
              var p = document.querySelector(".video-preparando-pct");
              var b = document.querySelector(".video-preparando-barra");
              if (p) p.textContent = pct + "%";
              if (b) b.style.width = pct + "%";
            });
        });
      })(i);
    }
    ui.videoCarregando = cadeia.then(function () {
      var b64 = window.IMPOSTOR_VIDEO_PARTES.join("");
      window.IMPOSTOR_VIDEO_PARTES = null;
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
      ui.videoBlobUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
      ui.videoCarregando = null;
    }).catch(function (e) { ui.videoCarregando = null; window.IMPOSTOR_VIDEO_PARTES = null; throw e; });
  }
  ui.videoCarregando.then(function () { if (ui.videoAberto) mostrarVideo(); })
    .catch(function () {
      if (!ui.videoAberto) return;
      document.getElementById("modal").innerHTML = '<div class="video-fundo">' + videoFecharHtml() +
        '<p class="video-preparando">Não consegui preparar o vídeo agora. Confira a conexão e tente de novo.</p>' +
        '<button class="btn preview-acao" data-action="ver-video"><span class="preview-texto">Tentar de novo</span></button></div>';
    });
}
function mostrarVideo() {
  document.getElementById("modal").innerHTML =
    '<div class="video-fundo">' + videoFecharHtml() +
    '<video class="video-jogador-video" playsinline controls preload="auto" aria-label="Vídeo animado de como jogar Impostor da Praia" src="' + ui.videoBlobUrl + '"></video></div>';
  var v = document.querySelector(".video-jogador-video");
  if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
}
function fecharVideo() {
  var v = document.querySelector(".video-jogador-video");
  if (v) { try { v.pause(); } catch (e) {} }
  ui.videoAberto = false;
  abrirComoJogar();
}
/* girar o aparelho pausa o vídeo na hora */
function pausarVideoAoGirar() {
  var v = document.querySelector(".video-jogador-video");
  if (v && !v.paused) v.pause();
}
window.addEventListener("orientationchange", pausarVideoAoGirar);
if (window.matchMedia) {
  var mqVideo = window.matchMedia("(orientation: landscape)");
  if (mqVideo.addEventListener) mqVideo.addEventListener("change", pausarVideoAoGirar);
}

/* ---------- ações ---------- */
function confirmarEscolha() {
  var s = ui.seletor;
  var p = personagem(s.personagem);
  var nome = p.generico ? (s.nome || "").trim() : p.nome;
  if (p.generico && !nome) { toast("Escreva seu nome pra continuar."); return; }
  s.cor = corAleatoria(s.ocupados);   // cor sorteada automaticamente
  if (!p.generico && s.ocupados.some(function (o) { return o.personagem === s.personagem; })) {
    toast("Esse personagem já foi escolhido."); return;
  }
  var escolha = { nome: nome.slice(0, 20), personagem: s.personagem, cor: s.cor };
  var aoConfirmar = s.aoConfirmar;
  fecharModal();
  if (aoConfirmar) aoConfirmar(escolha);
}

/* botoes encolhem conforme a rolagem, ate um minimo de leitura */
document.addEventListener("scroll", function (ev) {
  var alvo = ev.target;
  if (!alvo.classList || !alvo.classList.contains("conteudo")) return;
  var rodape = document.querySelector(".rodape-acoes");
  if (!rodape) return;
  rodape.classList.toggle("compacto", alvo.scrollTop > 120);
}, true);

function tocarSegredo() {
    if (document.querySelector(".modal-centro")) { fecharModal(); return; }
    if (ui.modo === "solo" && ui.revelado && ui.rever) {
      ui.revelado = false;
      ui.rever = false;
      ui.fase = "discussao";
    } else if (ui.modo === "solo" && ui.revelado) {
      /* offline: tocar de novo esconde e ja passa pro proximo */
      ui.revelado = false;
      if (ui.revelarIdx >= ui.rodada.ordem.length - 1) ui.fase = "discussao";
      else ui.revelarIdx++;
    } else {
      ui.revelado = !ui.revelado;
      if (ui.revelado && ui.modo !== "solo" && ui.rodada) {
        var meuIdViu = ui.modo === "teste" ? ui.perspectiva : ui.sala.meuId;
        ui.rodada.viu = ui.rodada.viu || {};
        if (!ui.rodada.viu[meuIdViu]) {
          ui.rodada.viu[meuIdViu] = true;
          if (ui.modo === "sala") {
            if (ui.sala.anfitriao) transmitirEstado();
            else { aguardarServidor(); publicarAcaoConvidado({ tipo: "viu", de: meuIdViu }); }
          }
        }
        conferirTodosViram();
      }
    }
    render();
}

document.addEventListener("click", function (ev) {
  var alvo = ev.target.closest("[data-action]");
  if (!alvo) {
    /* segredo: tocar em qualquer area fora dos controles revela/esconde */
    if (ui.fase === "revelar" && ui.rodada && document.querySelector(".carta-segredo") &&
        !document.querySelector(".modal-fundo") &&
        !ev.target.closest("button,input,select,textarea,a")) tocarSegredo();
    return;
  }
  var acao = alvo.getAttribute("data-action");
  var id = alvo.getAttribute("data-id");

  if (acao === "modo-solo") iniciarSolo();
  else if (acao === "modo-sala") { ui.tela = "sala-entrada"; render(); }
  else if (acao === "como-jogar") abrirComoJogar();
  else if (acao === "ver-video") abrirVideo();
  else if (acao === "fechar-video") fecharVideo();
  else if (acao === "fechar-modal") fecharModal();
  else if (acao === "voltar-home") { sairSala(); ui.modo = null; ui.tela = "home"; render(); }
  else if (acao === "voltar-solo") { ui.tela = "solo-setup"; render(); }
  else if (acao === "voltar-lobby") { ui.tela = "lobby"; render(); }
  else if (acao === "sair-sala") { sairSala(); ui.modo = null; ui.tela = "home"; render(); }

  else if (acao === "sel-personagem") {
    ui._scrollCarrossel = {};
    document.querySelectorAll(".carrossel-personagens").forEach(function (t, i) {
      t.dataset.trilho = i; ui._scrollCarrossel[i] = t.scrollLeft;
    });
    ui.seletor.personagem = id; ui.seletor.focarNome = personagem(id).generico;
    /* resposta instantanea: marca na hora, reconstrói depois */
    document.querySelectorAll(".personagem").forEach(function (b) {
      b.classList.toggle("selecionado", b.dataset.id === id);
    });
    var tocado = document.querySelector('.personagem[data-id="' + id + '"] img');
    var previa = document.querySelector(".previa img");
    if (tocado && previa) previa.src = tocado.src;
    var nomePrevia = document.querySelector(".nome-previa");
    if (nomePrevia) nomePrevia.textContent = personagem(id).generico ? (ui.seletor.nome || "Digite seu nome") : personagem(id).nome;
    if (navigator.vibrate) navigator.vibrate(10);
    requestAnimationFrame(function () { renderModal(); });
  }
  else if (acao === "sel-confirmar") confirmarEscolha();
  else if (acao === "sel-cancelar") fecharModal();

  else if (acao === "solo-menos" || acao === "solo-mais") {
    var nova = ui.soloQtd + (acao === "solo-mais" ? 1 : -1);
    nova = Math.max(MIN_JOGADORES, Math.min(MAX_JOGADORES, nova));
    while (ui.soloSlots.length < nova) ui.soloSlots.push(null);
    ui.soloSlots.length = nova;
    ui.soloQtd = nova;
    render();
  }
  else if (acao === "solo-escolher") escolherSlotSolo(parseInt(id, 10));
  else if (acao === "solo-comecar") {
    ui.jogadores = ui.soloSlots.map(function (s) {
      return { id: uid(), nome: s.nome, personagem: s.personagem, cor: s.cor, pontos: 0, vezesImpostor: 0, escapou: 0, votosCertos: 0 };
    });
    ui.categoriaSel = null;
    ui.tela = "categoria";
    render();
  }
  else if (acao === "categoria") { ui.categoriaSel = parseInt(id, 10); if (navigator.vibrate) navigator.vibrate(15); render(); }
  else if (acao === "modo-jogo") { ui.modoJogo = id; render(); }
  else if (acao === "qtd-impostores") { ui.qtdImpostores = parseInt(id, 10); render(); }
  else if (acao === "voltar-sala") {
    var u = ultimaSala();
    if (u) conectarSala(u.codigo, false, u.escolha, null, { donoOriginal: !!u.dono });
  }
  else if (acao === "comecar-rodada") {
    if (ui._aguardando) return;
    ui._aguardando = true;
    alvo.disabled = true;
    alvo.textContent = "Aguarde…";
    setTimeout(function () { ui._aguardando = false; }, 1200);
    novaRodada(ui.categoriaSel);
    if (ui.modo === "sala") { enviarPrivados(); transmitirEstado(); }
    render();
  }
  else if (acao === "esqueceu") {
    var modal = document.getElementById("modal");
    modal.innerHTML =
      '<div class="modal-fundo"><div class="modal-caixa">' +
        '<h3>Quem esqueceu?</h3>' +
        '<p class="dica">Toque na pessoa que vai olhar o segredo de novo.</p>' +
        '<div class="modal-conteudo"><div class="lista-jogadores">' +
        ui.rodada.ordem.map(function (jid) {
          var j = jogadorPorId(jid);
          return '<button class="jogador" data-action="rever" data-id="' + jid + '">' + imgAvatar(j) +
            '<span class="nome">' + esc(j.nome) + '</span></button>';
        }).join("") +
        '</div></div>' +
        '<div class="rodape-acoes"><button class="btn btn-claro btn-pequeno" data-action="fechar-modal">Cancelar</button></div>' +
      '</div></div>';
  }
  else if (acao === "rever") {
    fecharModal();
    ui.rever = true;
    ui.revelado = false;
    ui.revelarIdx = ui.rodada.ordem.indexOf(id);
    ui.fase = "revelar";
    render();
  }
  else if (acao === "revelar-toque") tocarSegredo();
  else if (acao === "revelar-proximo") {
    ui.revelado = false;
    if (ui.rever) { ui.rever = false; ui.fase = "discussao"; }
    else if (ui.revelarIdx >= ui.rodada.ordem.length - 1) ui.fase = "discussao";
    else ui.revelarIdx++;
    render();
  }
  else if (acao === "revelar-anterior") {
    ui.revelado = false;
    if (ui.fase === "discussao") { ui.fase = "revelar"; ui.revelarIdx = ui.rodada.ordem.length - 1; }
    else if (ui.revelarIdx > 0) ui.revelarIdx--;
    render();
  }
  else if (acao === "ir-discussao") {
    var proximo = proximoDaOrdem();
    if (proximo) {
      /* ordem definida pelo adm: comeca a proxima pessoa, sem escolher */
      ui.rodada.comecaId = proximo;
      ui.ultimoComecaId = proximo;
      ui.fase = "discussao";
      if (ui.modo === "sala") transmitirEstado();
      render();
      mostrarQuemComeca();
      return;
    }
    document.getElementById("modal").innerHTML =
      '<div class="modal-fundo"><div class="modal-caixa"><h3>Quem começa?</h3>' +
      '<p class="dica">Toque no avatar de quem fala primeiro. Depois segue no sentido horário.</p>' +
      '<div class="lista-jogadores">' + ui.jogadores.map(function (j) {
        return '<button class="jogador" data-action="quem-comeca" data-id="' + j.id + '">' + imgAvatar(j) +
          '<span class="nome">' + esc(j.nome) + '</span></button>';
      }).join("") + '</div></div></div>';
  }
  else if (acao === "quem-comeca") {
    ui.rodada.comecaId = id;
    ui.ultimoComecaId = id;
    ui.fase = "discussao";
    fecharModal();
    if (ui.modo === "sala") transmitirEstado();
    render();
    mostrarQuemComeca();
  }
  else if (acao === "ir-votacao") {
    ui.fase = "votacao";
    ui.votoSelecionado = null;
    if (ui.modo === "sala") transmitirEstado();
    render();
  }
  else if (acao === "voto-solo") { ui.votoSelecionado = id; render(); }
  else if (acao === "confirmar-voto-solo") {
    ui.rodada.acusadoId = ui.votoSelecionado;
    ui.rodada.votos = {};
    finalizarRodada();
    render();
  }
  else if (acao === "perspectiva") {
    ui.perspectiva = id; ui.revelado = false; render();
    if (ui.fase === "discussao" && ui.rodada && ui.rodada.comecaId) mostrarQuemComeca();
  }
  else if (acao === "voto-sala") {
    if (ui.votandoPor) {
      if (id !== ui.votandoPor) {
        var porId = ui.votandoPor;
        ui.rodada.votos[porId] = id;
        ui.votandoPor = null;
        if (ui.modo === "sala" && souAnfitriao()) transmitirEstado();
        else if (ui.modo === "sala") { aguardarServidor("Registrando o voto…"); publicarAcaoConvidado({ tipo: "votar-por", de: ui.sala.meuId, por: porId, alvo: id }); }
        encerrarVotacao();
        render();
      }
    } else if (ui.modo === "teste") {
      if (!ui.rodada.votos[ui.perspectiva] && id !== ui.perspectiva) {
        ui.rodada.votos[ui.perspectiva] = id;
        var faltam = jogadoresAtivos().filter(function (j) { return !ui.rodada.votos[j.id]; });
        if (!faltam.length) {
          apurarVotos();
          if (ui.fase === "palpite") ui.perspectiva = ui.rodada.impostorId;
        } else ui.perspectiva = faltam[0].id;
        render();
      }
    } else if (souAnfitriao()) {
      if (id !== ui.sala.meuId) {
        ui.rodada.votos[ui.sala.meuId] = id;
        if (Object.keys(ui.rodada.votos).length >= participantesRodada().length) apurarVotos();
        transmitirEstado();
        render();
      }
    } else {
      ui.rodada.votos[ui.sala.meuId] = id;
      ui._meuVoto = id;
      aguardarServidor("Registrando seu voto…"); publicarAcaoConvidado({ tipo: "votar", de: ui.sala.meuId, alvo: id });
      render();
    }
  }
  else if (acao === "confirmar-palpite") {
    var input = document.getElementById("palpite");
    var texto = input ? input.value.trim() : "";
    if (!texto) { toast("Escreva uma palavra pra chutar."); return; }
    if (ui.modo === "solo" || souAnfitriao()) {
      ui.rodada.palpite = texto;
      finalizarRodada();
      if (ui.modo === "sala") transmitirEstado();
      render();
    } else {
      publicar(topicoSala(ui.sala.codigo) + "/acao", { tipo: "palpite", de: ui.sala.meuId, texto: texto });
      toast("Palpite enviado!");
      alvo.disabled = true;
    }
  }
  else if (acao === "nova-rodada") {
    ui.categoriaSel = null;
    ui.tela = "categoria";
    if (ui.modo === "sala") {
      /* avisa a turma que volta pro lobby enquanto escolhe a categoria */
      var rodadaGuardada = ui.rodada;
      ui.rodada = null; ui.fase = null;
      transmitirEstado();
      ui.rodada = rodadaGuardada;
    }
    render();
  }
  else if (acao === "encerrar") {
    if (ui.modo === "teste") {
      ui.rodada = null; ui.fase = null; ui.tela = "lobby";
      render();
    } else if (ui.modo === "sala") {
      ui.rodada = null; ui.fase = null; ui.tela = "lobby";
      transmitirEstado();
      render();
    } else {
      ui.tela = "home"; ui.modo = null; ui.rodada = null; ui.fase = null;
      render();
    }
  }
  else if (acao === "criar-sala") {
    abrirSeletor({
      ocupados: [], online: true,
      aoConfirmar: function (escolha) {
        conectarSala(gerarCodigo(), true, escolha);
      }
    });
  }
  else if (acao === "entrar-sala") {
    var campo = document.getElementById("codigo-entrada");
    var codigo = (campo ? campo.value : "").trim().toUpperCase();
    if (codigo === "XXX") {
      ui.entradaCodigo = codigo;
      abrirSeletor({
        ocupados: [], online: true,
        aoConfirmar: function (escolha) { iniciarSalaTeste(escolha); }
      });
      return;
    }
    if (codigo.length !== 3) { toast("Digite o código de 3 letras da sala."); return; }
    ui.entradaCodigo = codigo;
    /* busca quem ja esta na sala pra deixar os escolhidos inativos */
    aguardarServidor("Procurando a sala…");
    var achou = false;
    var temp = mqtt.connect(BROKERS[0], { clientId: "impostor-busca-" + uid(), clean: true, connectTimeout: 6000, reconnectPeriod: 0 });
    var abrirCom = function (ocupados) {
      if (achou) return; achou = true;
      pararAguardar();
      try { temp.end(true); } catch (e) {}
      abrirSeletor({
        ocupados: ocupados, online: true,
        aoConfirmar: function (escolha) { conectarSala(codigo, false, escolha); }
      });
    };
    temp.on("connect", function () { temp.subscribe(topicoSala(codigo) + "/estado"); });
    temp.on("message", function (topico, payload) {
      try {
        var msg = JSON.parse(payload.toString());
        if (msg && msg.jogadores) abrirCom(msg.jogadores.map(function (j) { return { personagem: j.personagem, cor: j.cor }; }));
      } catch (e) {}
    });
    temp.on("error", function () { abrirCom([]); });
    setTimeout(function () { abrirCom([]); }, 3000);
  }
  else if (acao === "ver-palavra") {
    var priv = ui.modo === "teste" ? segredoDe(ui.perspectiva) : ui.sala.privado;
    ui.revelado = true;
    document.getElementById("modal").innerHTML =
      '<div class="modal-fundo modal-centro" data-action="fechar-modal"><div class="modal-caixa"><h3>Seu segredo</h3>' +
      (priv ? segredoHTML(priv.impostor, priv.palavra, ui.rodada.categoria) : '<p class="dica">Recebendo seu segredo…</p>') +
      '</div></div>';
  }
  else if (acao === "ver-codigo") {
    document.getElementById("modal").innerHTML =
      '<div class="modal-fundo"><div class="modal-caixa"><h3>QR Code da sala</h3>' +
      '<div id="qr-codigo" class="qr"></div>' +
      '<p class="dica">Aponte a câmera pra entrar na sala <strong>' + esc(ui.sala.codigo) + '</strong>.</p>' +
      '<button class="btn" data-action="fechar-modal">Fechar</button></div></div>';
    desenharQR(document.getElementById("qr-codigo"), ui.sala.codigo);
  }
  else if (acao === "encerrar-votacao") encerrarVotacao();
  else if (acao === "votar-por") { ui.votandoPor = id; fecharModal(); render(); }
  else if (acao === "voto-por-ela") {
    var partes = id.split(":");
    ui.rodada.votos[partes[0]] = partes[1];
    if (ui.modo === "sala") transmitirEstado();
    encerrarVotacao();
  }
  else if (acao === "abrir-ordem") {
    if (!souAnfitriao()) return;
    ui.ordemRascunho = (ordemComecaNormalizada() || ui.jogadores.map(function (j) { return j.id; })).slice();
    ui.tela = "ordem-comeca";
    render();
  }
  else if (acao === "ordem-sobe" || acao === "ordem-desce") {
    var rasc = ui.ordemRascunho || [];
    var pos = rasc.indexOf(id);
    var destino = pos + (acao === "ordem-sobe" ? -1 : 1);
    if (pos >= 0 && destino >= 0 && destino < rasc.length) {
      var tmp = rasc[pos]; rasc[pos] = rasc[destino]; rasc[destino] = tmp;
      if (navigator.vibrate) navigator.vibrate(10);
      render();
    }
  }
  else if (acao === "ordem-confirmar") {
    if (!souAnfitriao()) return;
    ui.ordemComeca = (ui.ordemRascunho || []).slice();
    ui.ordemRascunho = null;
    ui.tela = "lobby";
    if (ui.modo === "sala") transmitirEstado();
    toast("Ordem de quem começa salva.");
    render();
  }
  else if (acao === "ordem-cancelar") {
    ui.ordemRascunho = null;
    ui.tela = "lobby";
    render();
  }
  else if (acao === "lobby-comecar") {
    ui.categoriaSel = null;
    ui.tela = "categoria";
    render();
  }
});

/* pre-decodifica os avatares em segundo plano pra nao travar nos toques */
if (window.requestIdleCallback) requestIdleCallback(function () {
  Object.keys(window.AVATARES || {}).forEach(function (k) {
    var i = new Image(); i.src = window.AVATARES[k]; if (i.decode) i.decode().catch(function () {});
  });
});
/* entrada pelo QR Code: #sala=XXX */
(function init() {
  var m = location.hash.match(/sala=([A-Za-z]{3})/);
  if (m) {
    ui.entradaCodigo = m[1].toUpperCase();
    ui.tela = "sala-entrada";
  }
  render();
})();

window.__impostor = { ui: ui, PERSONAGENS: PERSONAGENS, CORES: CORES, CATEGORIAS: CATEGORIAS, VERSAO_ATUAL: VERSAO_ATUAL, receberAcao: receberAcao, transmitirEstado: transmitirEstado, render: render, sairSala: sairSala, verificarMigracao: verificarMigracao };

// Verifica se ha versao nova ao abrir e recarrega sozinho.
(function verificarAtualizacao() {
  try {
    if (sessionStorage.getItem("impostor-atualizou") === String(VERSAO_ATUAL)) return;
    fetch(location.pathname + "?verifica=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var m = html.match(/styles\.css\?v=(\d+)/);
        if (m && Number(m[1]) > VERSAO_ATUAL) {
          sessionStorage.setItem("impostor-atualizou", m[1]);
          location.replace(location.pathname + "?v=" + m[1]);
        }
      }).catch(function () {});
  } catch (e) {}
})();
