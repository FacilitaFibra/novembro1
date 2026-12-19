/* =====================================================================
   FORMULÁRIO DINÂMICO DE CADASTRO
   Monta o formulário em qualquer elemento com o atributo data-cadastro.
   Use data-segmento="solar", "veicular" ou "residencial" para abrir
   o formulário já no segmento certo.
   Os dados vão direto para o Google Formulários configurado em js/google-form.js.
   Não é preciso editar este arquivo.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var GF = CFG.googleForm || { actionUrl: "", campos: {} };

  var SEGMENTOS = {
    solar: {
      rotulo: "Energia solar",
      empresa: "Geo Solares Energia Solar",
      valor: "Energia solar (Geo Solares)",
      descricao: "Orçamento de sistema fotovoltaico para casa, empresa, condomínio ou área rural.",
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>'
    },
    veicular: {
      rotulo: "Proteção veicular",
      empresa: "Premium Clube",
      valor: "Proteção veicular (Premium Clube)",
      descricao: "Cotação para carro, moto, aplicativo, táxi, utilitário, elétrico ou pesado.",
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16.5h14M3.5 16.5V13l2-4.5A2 2 0 0 1 7.3 7.3h9.4a2 2 0 0 1 1.8 1.2l2 4.5v3.5a1 1 0 0 1-1 1h-1.5M3.5 16.5a1 1 0 0 0 1 1H6"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/><path d="M4 12.5h16"/></svg>'
    },
    residencial: {
      rotulo: "Proteção residencial",
      empresa: "Premium Clube",
      valor: "Proteção residencial (Premium Clube)",
      descricao: "Informações e cotação de proteção para casa ou apartamento.",
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>'
    }
  };

  var OPCOES = {
    uf: ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"],
    tipoCliente: ["Pessoa física", "Empresa (CNPJ)"],
    melhorHorario: ["Manhã", "Tarde", "Noite", "Qualquer horário"],
    solarImovel: ["Casa", "Empresa ou comércio", "Condomínio", "Área rural ou agronegócio", "Indústria ou projeto de grande porte", "Outro"],
    solarConta: ["Até R$ 300", "De R$ 300 a R$ 500", "De R$ 500 a R$ 1.000", "De R$ 1.000 a R$ 3.000", "Acima de R$ 3.000"],
    solarTelhado: ["Telha de cerâmica", "Telha de fibrocimento", "Laje", "Telha metálica", "Instalação no solo", "Não sei informar"],
    solarFinanciamento: ["Quero simular financiamento", "Pagamento à vista", "Quero comparar as duas opções"],
    veiculoTipo: ["Carro de passeio", "Moto", "Carro de aplicativo", "Táxi", "Utilitário", "SUV ou caminhonete", "Elétrico ou híbrido", "Pesado (caminhão, ônibus, carreta)", "Outro"],
    veiculoUso: ["Particular", "Trabalho com aplicativo", "Táxi", "Comercial ou entregas"],
    resImovel: ["Casa", "Apartamento", "Casa em condomínio", "Imóvel comercial"],
    resSituacao: ["Próprio", "Alugado"]
  };

  /* ---------- utilitários ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function options(lista, placeholder) {
    var h = '<option value="">' + esc(placeholder || "Selecione") + "</option>";
    lista.forEach(function (o) { h += '<option value="' + esc(o) + '">' + esc(o) + "</option>"; });
    return h;
  }
  function campo(id, rotulo, controle, extraClasse) {
    return '<div class="campo ' + (extraClasse || "") + '"><label for="' + id + '">' + rotulo + "</label>" + controle + "</div>";
  }
  function soDigitos(v) { return String(v || "").replace(/\D/g, ""); }
  function linkWhatsApp(texto) {
    return "https://wa.me/" + soDigitos(CFG.whatsapp) + "?text=" + encodeURIComponent(texto);
  }
  function origemVisita() {
    var p = new URLSearchParams(window.location.search);
    var partes = [document.title.split("|")[0].trim() || window.location.pathname];
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
      if (p.get(k)) partes.push(k.replace("utm_", "") + "=" + p.get(k));
    });
    return partes.join(" | ");
  }

  /* ---------- montagem ---------- */
  function montar(raiz, n) {
    var pre = raiz.getAttribute("data-segmento") || "";
    var p = "f" + n + "-";
    var conectado = !!GF.actionUrl;

    var cards = "";
    Object.keys(SEGMENTOS).forEach(function (k) {
      var s = SEGMENTOS[k];
      cards +=
        '<label class="seg-card seg-card--' + k + '">' +
        '<input type="radio" name="segmento" value="' + k + '"' + (pre === k ? " checked" : "") + ">" +
        '<span class="seg-card__icone">' + s.icone + "</span>" +
        '<span class="seg-card__texto"><strong>' + s.rotulo + "</strong><small>" + s.empresa + "</small></span>" +
        "</label>";
    });

    raiz.innerHTML =
      (conectado ? "" :
        '<div class="aviso-config" role="note"><strong>Formulário em modo de teste.</strong> Ainda não está ligado ao Google Formulários. ' +
        'Siga o guia <em>google-forms/COMO-CRIAR-O-FORMULARIO.md</em> e cole o texto gerado em <em>js/google-form.js</em>.</div>') +
      '<form class="cadastro" novalidate>' +
      '<fieldset class="etapa"><legend><span class="etapa__num">1</span> O que você procura?</legend>' +
      '<div class="seg-grid">' + cards + "</div>" +
      '<p class="seg-descricao" aria-live="polite"></p></fieldset>' +

      '<fieldset class="etapa etapa--dados"><legend><span class="etapa__num">2</span> Seus dados</legend><div class="grade">' +
      campo(p + "nome", "Nome completo *", '<input id="' + p + 'nome" name="nome" autocomplete="name" required maxlength="120">', "col-2") +
      campo(p + "whatsapp", "WhatsApp com DDD *", '<input id="' + p + 'whatsapp" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="(00) 00000-0000" required>') +
      campo(p + "email", "E-mail", '<input id="' + p + 'email" name="email" type="email" autocomplete="email" maxlength="120">') +
      campo(p + "cidade", "Cidade *", '<input id="' + p + 'cidade" name="cidade" autocomplete="address-level2" required maxlength="80">') +
      campo(p + "uf", "Estado *", '<select id="' + p + 'uf" name="uf" required>' + options(OPCOES.uf, "UF") + "</select>") +
      campo(p + "tipoCliente", "Você é *", '<select id="' + p + 'tipoCliente" name="tipoCliente" required>' + options(OPCOES.tipoCliente) + "</select>") +
      campo(p + "melhorHorario", "Melhor horário para contato", '<select id="' + p + 'melhorHorario" name="melhorHorario">' + options(OPCOES.melhorHorario) + "</select>") +
      "</div></fieldset>" +

      '<fieldset class="etapa bloco-seg" data-bloco="solar" hidden><legend><span class="etapa__num">3</span> Sobre o seu consumo de energia</legend><div class="grade">' +
      campo(p + "solarImovel", "Onde será instalado? *", '<select id="' + p + 'solarImovel" name="solarImovel" data-obrig="solar">' + options(OPCOES.solarImovel) + "</select>") +
      campo(p + "solarConta", "Valor médio da conta de luz *", '<select id="' + p + 'solarConta" name="solarConta" data-obrig="solar">' + options(OPCOES.solarConta) + "</select>") +
      campo(p + "solarDistribuidora", "Distribuidora de energia", '<input id="' + p + 'solarDistribuidora" name="solarDistribuidora" placeholder="Ex.: Coelba, Enel, Cemig" maxlength="60">') +
      campo(p + "solarTelhado", "Tipo de telhado ou local", '<select id="' + p + 'solarTelhado" name="solarTelhado">' + options(OPCOES.solarTelhado) + "</select>") +
      campo(p + "solarFinanciamento", "Forma de pagamento de interesse", '<select id="' + p + 'solarFinanciamento" name="solarFinanciamento">' + options(OPCOES.solarFinanciamento) + "</select>", "col-2") +
      '<p class="dica col-2">Dica: tenha em mãos uma conta de luz recente. Ela é a base do dimensionamento do sistema.</p>' +
      "</div></fieldset>" +

      '<fieldset class="etapa bloco-seg" data-bloco="veicular" hidden><legend><span class="etapa__num">3</span> Sobre o seu veículo</legend><div class="grade">' +
      campo(p + "veiculoTipo", "Tipo de veículo *", '<select id="' + p + 'veiculoTipo" name="veiculoTipo" data-obrig="veicular">' + options(OPCOES.veiculoTipo) + "</select>") +
      campo(p + "veiculoUso", "Uso principal", '<select id="' + p + 'veiculoUso" name="veiculoUso">' + options(OPCOES.veiculoUso) + "</select>") +
      campo(p + "veiculoModelo", "Marca e modelo *", '<input id="' + p + 'veiculoModelo" name="veiculoModelo" data-obrig="veicular" placeholder="Ex.: Fiat Argo 1.0" maxlength="80">') +
      campo(p + "veiculoAno", "Ano do modelo *", '<input id="' + p + 'veiculoAno" name="veiculoAno" data-obrig="veicular" inputmode="numeric" maxlength="4" placeholder="Ex.: 2021">') +
      campo(p + "veiculoPlaca", "Placa (opcional)", '<input id="' + p + 'veiculoPlaca" name="veiculoPlaca" maxlength="8" placeholder="ABC1D23">', "col-2") +
      "</div></fieldset>" +

      '<fieldset class="etapa bloco-seg" data-bloco="residencial" hidden><legend><span class="etapa__num">3</span> Sobre o seu imóvel</legend><div class="grade">' +
      campo(p + "resImovel", "Tipo de imóvel *", '<select id="' + p + 'resImovel" name="resImovel" data-obrig="residencial">' + options(OPCOES.resImovel) + "</select>") +
      campo(p + "resSituacao", "O imóvel é", '<select id="' + p + 'resSituacao" name="resSituacao">' + options(OPCOES.resSituacao) + "</select>") +
      campo(p + "resCep", "CEP do imóvel", '<input id="' + p + 'resCep" name="resCep" inputmode="numeric" maxlength="9" placeholder="00000-000">') +
      "</div></fieldset>" +

      '<fieldset class="etapa etapa--final"><legend><span class="etapa__num etapa__num--final">3</span> Finalizar</legend><div class="grade">' +
      campo(p + "observacoes", "Observações", '<textarea id="' + p + 'observacoes" name="observacoes" rows="3" maxlength="800" placeholder="Conte o que for importante para o seu orçamento"></textarea>', "col-2") +
      '<label class="consentimento col-2"><input type="checkbox" name="consentimento" required> ' +
      "Autorizo o contato de " + esc(CFG.nome || "Stefanos Rojas") + " por WhatsApp, telefone ou e-mail para receber orçamento e orientações. Meus dados serão usados somente para este atendimento, conforme a LGPD.</label>" +
      '<div class="hp" aria-hidden="true"><label>Não preencha<input name="site_url" tabindex="-1" autocomplete="off"></label></div>' +
      "</div>" +
      '<p class="form-erro" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn--primario btn--grande">Enviar cadastro</button>' +
      '<p class="form-seguro">Seus dados ficam protegidos e não são compartilhados com terceiros.</p>' +
      "</fieldset>" +
      "</form>" +
      '<div class="form-sucesso" hidden tabindex="-1"></div>';

    var form = raiz.querySelector("form");
    ligar(raiz, form);
    if (pre) atualizarSegmento(form, pre);
  }

  function atualizarSegmento(form, seg) {
    form.querySelectorAll(".bloco-seg").forEach(function (b) {
      b.hidden = b.getAttribute("data-bloco") !== seg;
    });
    var desc = form.querySelector(".seg-descricao");
    desc.classList.remove("seg-descricao--erro");
    desc.textContent = seg ? SEGMENTOS[seg].descricao : "";
    form.querySelector(".etapa__num--final").textContent = seg ? "4" : "3";
  }

  function ligar(raiz, form) {
    form.addEventListener("change", function (e) {
      if (e.target.name === "segmento") atualizarSegmento(form, e.target.value);
    });

    var tel = form.querySelector('[name="whatsapp"]');
    tel.addEventListener("input", function () {
      var d = soDigitos(tel.value).slice(0, 11);
      var f = d;
      if (d.length > 2) f = "(" + d.slice(0, 2) + ") " + d.slice(2);
      if (d.length > 6) f = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
      tel.value = f;
    });
    var cep = form.querySelector('[name="resCep"]');
    cep.addEventListener("input", function () {
      var d = soDigitos(cep.value).slice(0, 8);
      cep.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
    });
    var placa = form.querySelector('[name="veiculoPlaca"]');
    placa.addEventListener("input", function () { placa.value = placa.value.toUpperCase().replace(/[^A-Z0-9-]/g, ""); });
    var ano = form.querySelector('[name="veiculoAno"]');
    ano.addEventListener("input", function () { ano.value = soDigitos(ano.value).slice(0, 4); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      enviar(raiz, form);
    });
  }

  function validar(form, seg) {
    var erros = [];
    form.querySelectorAll(".invalido").forEach(function (el) { el.classList.remove("invalido"); });
    function marca(el, msg) { el.classList.add("invalido"); erros.push({ el: el, msg: msg }); }

    if (!seg) erros.push({ el: form.querySelector('[name="segmento"]'), msg: "Escolha o que você procura." });

    ["nome", "cidade", "uf", "tipoCliente"].forEach(function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      if (!el.value.trim()) marca(el, "Preencha os campos obrigatórios (*).");
    });
    var tel = form.querySelector('[name="whatsapp"]');
    var d = soDigitos(tel.value);
    if (d.length < 10 || d.length > 11) marca(tel, "Informe um WhatsApp válido com DDD.");
    var em = form.querySelector('[name="email"]');
    if (em.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) marca(em, "Confira o e-mail informado.");

    if (seg) {
      form.querySelectorAll('[data-obrig="' + seg + '"]').forEach(function (el) {
        if (!el.value.trim()) marca(el, "Preencha os campos obrigatórios (*).");
      });
      if (seg === "veicular") {
        var ano = form.querySelector('[name="veiculoAno"]');
        var a = parseInt(ano.value, 10), atual = new Date().getFullYear() + 1;
        if (ano.value && (a < 1950 || a > atual)) marca(ano, "Confira o ano do veículo.");
      }
      var ck = form.querySelector('[name="consentimento"]');
      if (!ck.checked) marca(ck, "Para enviar, marque a autorização de contato.");
    }
    return erros;
  }

  function coletar(form, seg) {
    var g = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ""; };
    var dados = {
      segmento: SEGMENTOS[seg].valor,
      tipoCliente: g("tipoCliente"),
      nome: g("nome"),
      whatsapp: g("whatsapp"),
      email: g("email"),
      cidade: g("cidade"),
      uf: g("uf"),
      melhorHorario: g("melhorHorario"),
      observacoes: g("observacoes"),
      consentimento: "Sim, autorizo o contato (" + new Date().toLocaleString("pt-BR") + ")",
      origem: origemVisita()
    };
    var porSeg = {
      solar: ["solarImovel", "solarConta", "solarDistribuidora", "solarTelhado", "solarFinanciamento"],
      veicular: ["veiculoTipo", "veiculoModelo", "veiculoAno", "veiculoUso", "veiculoPlaca"],
      residencial: ["resImovel", "resSituacao", "resCep"]
    };
    porSeg[seg].forEach(function (n) { dados[n] = g(n); });
    return dados;
  }

  function resumo(d, seg) {
    var rot = {
      solarImovel: "Local", solarConta: "Conta de luz", solarDistribuidora: "Distribuidora", solarTelhado: "Telhado",
      solarFinanciamento: "Pagamento", veiculoTipo: "Veículo", veiculoModelo: "Modelo", veiculoAno: "Ano",
      veiculoUso: "Uso", veiculoPlaca: "Placa", resImovel: "Imóvel", resSituacao: "Situação", resCep: "CEP"
    };
    var linhas = [
      "Olá, " + (CFG.nome || "Stefanos") + "! Acabei de me cadastrar no site.",
      "Interesse: " + d.segmento,
      "Nome: " + d.nome,
      "Cidade: " + d.cidade + "/" + d.uf,
      "Perfil: " + d.tipoCliente
    ];
    Object.keys(rot).forEach(function (k) { if (d[k]) linhas.push(rot[k] + ": " + d[k]); });
    if (d.observacoes) linhas.push("Obs.: " + d.observacoes);
    return linhas.join("\n");
  }

  function registrarConversao(seg) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "cadastro_enviado", segmento: seg });
      if (typeof window.fbq === "function") window.fbq("track", "Lead", { content_category: seg });
      if (typeof window.gtag === "function") window.gtag("event", "generate_lead", { segmento: seg });
    } catch (err) { /* sem rastreamento configurado */ }
  }

  function enviar(raiz, form) {
    if (form.querySelector('[name="site_url"]').value) return; // robô
    var marcado = form.querySelector('[name="segmento"]:checked');
    var seg = marcado ? marcado.value : "";
    var erroEl = form.querySelector(".form-erro");
    var erros = validar(form, seg);
    if (erros.length) {
      if (!seg) {
        var desc = form.querySelector(".seg-descricao");
        desc.textContent = erros[0].msg;
        desc.classList.add("seg-descricao--erro");
        form.querySelector(".seg-grid").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      erroEl.textContent = erros[0].msg;
      erroEl.hidden = false;
      if (erros[0].el && erros[0].el.focus) erros[0].el.focus();
      return;
    }
    erroEl.hidden = true;

    var dados = coletar(form, seg);
    var botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.textContent = "Enviando...";

    var temWhats = soDigitos(CFG.whatsapp).length >= 12;

    var finalizar = function (gravado) {
      registrarConversao(seg);
      mostrarSucesso(raiz, form, dados, seg, gravado, temWhats);
    };

    if (!GF.actionUrl) {
      if (temWhats) window.open(linkWhatsApp(resumo(dados, seg)), "_blank", "noopener");
      finalizar(false);
      return;
    }

    var corpo = new URLSearchParams();
    Object.keys(dados).forEach(function (k) {
      var entry = (GF.campos || {})[k];
      if (entry && dados[k]) corpo.append(entry, dados[k]);
    });

    fetch(GF.actionUrl, { method: "POST", mode: "no-cors", body: corpo })
      .then(function () { finalizar(true); })
      .catch(function () {
        botao.disabled = false;
        botao.textContent = "Enviar cadastro";
        erroEl.hidden = false;
        erroEl.innerHTML = "Não foi possível enviar agora. Verifique sua internet e tente de novo" +
          (temWhats ? ', ou <a href="' + esc(linkWhatsApp(resumo(dados, seg))) + '" target="_blank" rel="noopener">fale direto pelo WhatsApp</a>.' : ".");
      });
  }

  function mostrarSucesso(raiz, form, dados, seg, gravado, temWhats) {
    var box = raiz.querySelector(".form-sucesso");
    var primeiroNome = dados.nome.split(" ")[0];
    box.innerHTML =
      '<div class="sucesso__icone" aria-hidden="true">✓</div>' +
      "<h3>Cadastro recebido, " + esc(primeiroNome) + "!</h3>" +
      (gravado || temWhats
        ? "<p>Recebi seus dados sobre <strong>" + esc(SEGMENTOS[seg].rotulo.toLowerCase()) + "</strong>. Vou analisar e entrar em contato pelo WhatsApp informado, no horário de sua preferência.</p>"
        : '<p class="aviso-config">Modo de teste: os dados foram validados, mas não foram gravados porque o formulário ainda não está ligado ao Google Formulários.</p>') +
      (temWhats
        ? '<a class="btn btn--whats" target="_blank" rel="noopener" href="' + esc(linkWhatsApp(resumo(dados, seg))) + '">Quero adiantar pelo WhatsApp</a>'
        : "") +
      '<button type="button" class="btn btn--link novo-cadastro">Fazer outro cadastro</button>';
    form.hidden = true;
    var aviso = raiz.querySelector(".aviso-config");
    if (aviso && gravado) aviso.hidden = true;
    box.hidden = false;
    box.focus();
    box.querySelector(".novo-cadastro").addEventListener("click", function () {
      form.reset();
      var b = form.querySelector('button[type="submit"]');
      b.disabled = false; b.textContent = "Enviar cadastro";
      atualizarSegmento(form, raiz.getAttribute("data-segmento") || "");
      var pre = raiz.getAttribute("data-segmento");
      if (pre) form.querySelector('[name="segmento"][value="' + pre + '"]').checked = true;
      box.hidden = true; form.hidden = false;
    });
  }

  function iniciar() {
    var alvo = document.querySelectorAll("[data-cadastro]");
    var pedido = new URLSearchParams(window.location.search).get("segmento");
    alvo.forEach(function (el, i) {
      if (pedido && SEGMENTOS[pedido] && !el.getAttribute("data-segmento-fixo")) el.setAttribute("data-segmento", pedido);
      montar(el, i);
    });
    // Links do tipo <a data-escolher="solar" href="#cadastro"> já escolhem o segmento
    document.querySelectorAll("[data-escolher]").forEach(function (a) {
      a.addEventListener("click", function () {
        var seg = a.getAttribute("data-escolher");
        var radio = document.querySelector('[data-cadastro] [name="segmento"][value="' + seg + '"]');
        if (radio) { radio.checked = true; atualizarSegmento(radio.form, seg); }
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
