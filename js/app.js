/* =========================================================
   FACILITA FIBRA - LÓGICA DO SITE
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.FF_CONFIG;
  var OPS = window.FF_OPERADORAS;
  var PLANOS = window.FF_PLANOS;
  var ORDEM = ["nio", "tim", "vero", "vivo", "claro"];

  /* ---------- utilitários ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function moeda(v) {
    return v.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function soDigitos(s) { return String(s || "").replace(/\D/g, ""); }
  function mascaraCep(v) {
    var d = soDigitos(v).slice(0, 8);
    return d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
  }
  function waLink(op, texto) {
    var num = (CFG.whatsapp && CFG.whatsapp[op]) || CFG.whatsapp.geral;
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(texto);
  }

  /* CEPs do Estado de São Paulo: 01000-000 a 19999-999 */
  function cepEhSP(cep) {
    var n = parseInt(soDigitos(cep).slice(0, 5), 10);
    return n >= 1000 && n <= 19999;
  }

  /* Busca endereço no ViaCEP (serviço público e gratuito). Falha de forma silenciosa. */
  function buscarEndereco(cep) {
    var d = soDigitos(cep);
    if (d.length !== 8 || !window.fetch) return Promise.resolve(null);
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 5000);
    return fetch("https://viacep.com.br/ws/" + d + "/json/", ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { clearTimeout(t); return j && !j.erro ? j : null; })
      .catch(function () { clearTimeout(t); return null; });
  }

  function textoEndereco(end, numero) {
    if (!end) return "";
    var partes = [];
    if (end.logradouro) partes.push(end.logradouro + (numero ? ", " + numero : ""));
    if (end.bairro) partes.push(end.bairro);
    if (end.localidade) partes.push(end.localidade + "/" + end.uf);
    return partes.join(" - ");
  }

  function nomePlano(p) {
    return OPS[p.op].nome + " " + p.nome + " " + p.velocidade +
      (p.preco != null ? " (" + (p.aPartir ? "a partir de " : "") + "R$ " + moeda(p.preco) + "/mês)" : "");
  }

  function mensagemWhats(dados, opDestino) {
    var linhas = ["Olá! Vim pelo site da Facilita Fibra e quero contratar internet."];
    if (dados.plano && dados.plano.op === opDestino) {
      linhas.push("Plano escolhido: " + nomePlano(dados.plano));
    } else {
      linhas.push("Operadora de interesse: " + OPS[opDestino].nome);
    }
    linhas.push("CEP: " + mascaraCep(dados.cep) + ", número " + dados.numero);
    if (dados.enderecoTexto) linhas.push("Endereço: " + dados.enderecoTexto);
    linhas.push("Tipo de cliente: " + dados.tipo);
    linhas.push("Quero seguir para verificar a aprovação e o agendamento.");
    return linhas.join("\n");
  }

  /* ---------- grade de planos ---------- */
  var tabs = $("#tabs");
  var grid = $("#plans");
  var opInfo = $("#opInfo");
  var opAtual = "nio";

  function renderTabs() {
    tabs.innerHTML = ORDEM.map(function (op) {
      return '<button role="tab" class="tab" data-op="' + op + '" style="--c:' + OPS[op].cor + '" aria-selected="' + (op === opAtual) + '">' + esc(OPS[op].nome) + "</button>";
    }).join("");
  }

  function cardPlano(p, idx) {
    var o = OPS[p.op];
    var preco;
    if (p.sobConsulta) {
      preco = '<div class="plan__price plan__price--consulta">Sob consulta</div>';
    } else {
      var partes = moeda(p.preco).split(",");
      preco =
        (p.de ? '<div class="plan__de">De R$ ' + moeda(p.de) + "</div>" : "") +
        '<div class="plan__price">' + (p.aPartir ? '<small class="plan__apartir">a partir de</small>' : "") +
        '<span class="plan__rs">R$</span><span class="plan__int">' + partes[0] + '</span><span class="plan__cents">,' + partes[1] + '<em>/mês</em></span></div>';
    }
    return (
      '<article class="plan' + (p.destaque ? " plan--destaque" : "") + '" style="--c:' + o.cor + '">' +
        (p.selo ? '<span class="plan__selo">' + esc(p.selo) + "</span>" : "") +
        '<div class="plan__op">' + esc(o.nome) + "</div>" +
        '<h3 class="plan__speed' + (p.velocidade.length > 12 ? " plan__speed--longo" : "") + '">' + esc(p.velocidade).replace(/(\d) (MEGA|GIGA|GB)/g, "$1&nbsp;$2") + "</h3>" +
        '<div class="plan__name">' + esc(p.nome) + "</div>" +
        preco +
        "<ul class=\"plan__list\">" + p.itens.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<button class="btn btn--plan" data-plano="' + idx + '">' + (p.sobConsulta ? "Consultar ofertas" : "Quero este plano") + "</button>" +
        '<small class="plan__30">1º pagamento 30 dias após a instalação</small>' +
      "</article>"
    );
  }

  function renderPlanos() {
    $all(".tab", tabs).forEach(function (b) { b.setAttribute("aria-selected", b.dataset.op === opAtual); });
    var o = OPS[opAtual];
    opInfo.style.setProperty("--c", o.cor);
    opInfo.innerHTML = "<strong>" + esc(o.nome) + ":</strong> " + esc(o.resumo) + ' <span class="op-info__obs">' + esc(o.observacao) + "</span>";
    var html = "";
    PLANOS.forEach(function (p, i) { if (p.op === opAtual) html += cardPlano(p, i); });
    grid.innerHTML = html;
    grid.classList.remove("plans--anim");
    void grid.offsetWidth;
    grid.classList.add("plans--anim");
  }

  function mostrarOperadora(op, rolar) {
    opAtual = op;
    renderPlanos();
    if (rolar) document.getElementById("planos").scrollIntoView({ behavior: "smooth" });
  }

  tabs.addEventListener("click", function (e) {
    var b = e.target.closest(".tab");
    if (b) mostrarOperadora(b.dataset.op);
  });

  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-plano]");
    if (b) abrirModalPlano(PLANOS[+b.dataset.plano]);
  });

  /* ---------- resultado da consulta ---------- */
  function montarResultado(dados) {
    var sp = dados.uf ? dados.uf === "SP" : cepEhSP(dados.cep);
    var plano = dados.plano;
    var opPlano = plano ? plano.op : null;
    var urlNio = CFG.consultaNioUrl + "?cep=" + soDigitos(dados.cep) + "&numero=" + encodeURIComponent(dados.numero);
    var h = "";

    if (dados.enderecoTexto) {
      h += '<div class="res-end">📍 ' + esc(dados.enderecoTexto) + "</div>";
    }

    // Regra: CEP do Estado de SP sempre tem viabilidade VIVO
    if (sp) {
      h +=
        '<div class="res res--ok" style="--c:' + OPS.vivo.cor + '">' +
          '<div class="res__tit">✅ Endereço viável para VIVO</div>' +
          "<p>Boa notícia! Há disponibilidade da <strong>VIVO</strong> para o seu endereço no Estado de São Paulo. Fale com um consultor para confirmar a aprovação e agendar a instalação.</p>" +
          '<div class="res__btns">' +
            '<a class="btn btn--wa" target="_blank" rel="noopener" href="' + waLink("vivo", mensagemWhats(dados, "vivo")) + '">💬 Contratar VIVO pelo WhatsApp</a>' +
            '<button class="btn btn--ghost" data-ver-op="vivo">Ver planos VIVO</button>' +
          "</div>" +
        "</div>";
    }

    // Operadora escolhida diferente de NIO e de VIVO-SP: segue direto para o WhatsApp
    if (opPlano && opPlano !== "nio" && !(sp && opPlano === "vivo")) {
      h +=
        '<div class="res" style="--c:' + OPS[opPlano].cor + '">' +
          '<div class="res__tit">' + esc(OPS[opPlano].nome) + "</div>" +
          "<p>Plano escolhido: <strong>" + esc(nomePlano(plano)) + "</strong>. Um consultor confirma a disponibilidade no seu endereço e segue com a contratação.</p>" +
          '<div class="res__btns"><a class="btn btn--wa" target="_blank" rel="noopener" href="' + waLink(opPlano, mensagemWhats(dados, opPlano)) + '">💬 Continuar pelo WhatsApp</a></div>' +
        "</div>";
    }

    // NIO: consulta pelo sistema oficial de viabilidade
    h +=
      '<div class="res" style="--c:' + OPS.nio.cor + '">' +
        '<div class="res__tit">NIO Internet</div>' +
        "<p>" + (opPlano === "nio" ? "Plano escolhido: <strong>" + esc(nomePlano(plano)) + "</strong>. " : "") +
        "Verifique a viabilidade da NIO no seu endereço pelo nosso sistema de consulta. Se aparecer <strong>“Endereço viável”</strong>, é só clicar no botão do WhatsApp para seguir com a aprovação e o agendamento.</p>" +
        '<div class="res__btns">' +
          '<a class="btn btn--primary" target="_blank" rel="noopener" href="' + esc(urlNio) + '">Consultar viabilidade NIO</a>' +
          '<a class="btn btn--ghost" target="_blank" rel="noopener" href="' + CFG.whatsappNioViavel + '">Já vi “Endereço viável”: contratar NIO</a>' +
        "</div>" +
      "</div>";

    // Demais operadoras
    h +=
      '<div class="res res--soft">' +
        "<p>Quer comparar com <strong>TIM, VERO, Claro" + (sp ? "" : " e VIVO") + "</strong>? Nosso consultor verifica todas as operadoras disponíveis no seu endereço.</p>" +
        '<a class="btn btn--ghost" target="_blank" rel="noopener" href="' + waLink("geral", mensagemGeral(dados)) + '">Consultar outras operadoras</a>' +
      "</div>";

    return h;
  }

  function mensagemGeral(dados) {
    return "Olá! Vim pelo site da Facilita Fibra. Quero saber quais operadoras atendem meu endereço.\n" +
      "CEP: " + mascaraCep(dados.cep) + ", número " + dados.numero +
      (dados.enderecoTexto ? "\nEndereço: " + dados.enderecoTexto : "") +
      "\nTipo de cliente: " + dados.tipo;
  }

  function processarConsulta(form, destino, plano) {
    var cep = soDigitos(form.cep.value);
    var numero = form.numero.value.trim();
    var tipo = (form.querySelector('input[name="tipo"]:checked') || {}).value || "Pessoa física";
    form.cep.classList.toggle("invalid", cep.length !== 8);
    form.numero.classList.toggle("invalid", !numero);
    if (cep.length !== 8 || !numero) {
      destino.innerHTML = '<div class="res res--erro">Informe um CEP válido com 8 números e o número do endereço.</div>';
      return;
    }
    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.dataset.txt = btn.dataset.txt || btn.textContent;
    btn.innerHTML = '<span class="spinner"></span> Consultando...';
    destino.innerHTML = "";

    buscarEndereco(cep).then(function (end) {
      var dados = {
        cep: cep, numero: numero, tipo: tipo, plano: plano || null,
        uf: end ? end.uf : null,
        enderecoTexto: textoEndereco(end, numero)
      };
      destino.innerHTML = montarResultado(dados);
      btn.disabled = false;
      btn.textContent = btn.dataset.txt;
      try { sessionStorage.setItem("ff_consulta", JSON.stringify({ cep: cep, numero: numero, tipo: tipo })); } catch (e) {}
      destino.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ---------- formulário principal ---------- */
  var formHero = $("#formConsulta");
  formHero.addEventListener("submit", function (e) {
    e.preventDefault();
    processarConsulta(formHero, $("#resultadoConsulta"), null);
  });

  document.addEventListener("input", function (e) {
    if (e.target.name === "cep") e.target.value = mascaraCep(e.target.value);
  });

  document.addEventListener("click", function (e) {
    var v = e.target.closest("[data-ver-op]");
    if (v) { e.preventDefault(); fecharModal(); mostrarOperadora(v.dataset.verOp, true); }
  });

  /* ---------- janela (modal) de contratação ---------- */
  var modal = $("#modal");
  var modalConteudo = $("#modalConteudo");

  function abrirModalPlano(p) {
    var o = OPS[p.op];
    var salvo = {};
    try { salvo = JSON.parse(sessionStorage.getItem("ff_consulta") || "{}"); } catch (e) {}
    modalConteudo.innerHTML =
      '<div class="modal__head" style="--c:' + o.cor + '">' +
        '<span class="plan__op">' + esc(o.nome) + "</span>" +
        '<h2 id="modalTitulo">' + esc(p.nome) + " " + esc(p.velocidade) + "</h2>" +
        (p.preco != null ? "<p>" + (p.aPartir ? "A partir de " : "") + "<strong>R$ " + moeda(p.preco) + "/mês</strong>. Primeiro pagamento só 30 dias após a instalação.</p>" : "<p>Ofertas conforme a sua região. Primeiro pagamento só 30 dias após a instalação.</p>") +
      "</div>" +
      '<form class="form" id="formModal" novalidate>' +
        '<div class="form__row">' +
          '<label>CEP<input type="text" name="cep" inputmode="numeric" placeholder="00000-000" maxlength="9" value="' + esc(mascaraCep(salvo.cep || "")) + '" required autocomplete="postal-code"></label>' +
          '<label>Número<input type="text" name="numero" inputmode="numeric" placeholder="Ex.: 120" value="' + esc(salvo.numero || "") + '" required></label>' +
        "</div>" +
        '<div class="seg"><label><input type="radio" name="tipo" value="Pessoa física"' + (salvo.tipo !== "Empresa (CNPJ)" ? " checked" : "") + '><span>Para minha casa</span></label>' +
        '<label><input type="radio" name="tipo" value="Empresa (CNPJ)"' + (salvo.tipo === "Empresa (CNPJ)" ? " checked" : "") + "><span>Para empresa</span></label></div>" +
        '<button type="submit" class="btn btn--primary btn--block">Verificar disponibilidade</button>' +
      "</form>" +
      '<div class="result" id="resultadoModal" aria-live="polite"></div>';

    var f = $("#formModal");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      processarConsulta(f, $("#resultadoModal"), p);
    });
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(function () { (f.cep.value ? f.numero : f.cep).focus(); }, 50);
  }

  function fecharModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) fecharModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharModal(); });

  /* ---------- links gerais de WhatsApp ---------- */
  $all("[data-wa-geral]").forEach(function (a) {
    a.href = waLink("geral", "Olá! Vim pelo site da Facilita Fibra e quero ajuda para contratar internet fibra.");
    a.target = "_blank"; a.rel = "noopener";
  });
  $all("[data-wa-empresa]").forEach(function (a) {
    a.href = waLink("geral", "Olá! Vim pelo site da Facilita Fibra. Quero internet para minha empresa (CNPJ).");
    a.target = "_blank"; a.rel = "noopener";
  });
  $all("[data-telefone]").forEach(function (s) { s.textContent = CFG.telefoneExibicao; });
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- menu mobile e cabeçalho ---------- */
  var toggle = $("#menuToggle");
  var nav = $("#nav");
  toggle.addEventListener("click", function () {
    var aberto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", aberto);
  });
  $all("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); }); });
  var header = $(".header");
  window.addEventListener("scroll", function () { header.classList.toggle("is-scrolled", window.scrollY > 10); }, { passive: true });

  /* ---------- animação ao rolar ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $all(".step, .mini, .faq, .section__head").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  /* ---------- início ---------- */
  var hashOp = (location.hash || "").replace("#", "");
  if (ORDEM.indexOf(hashOp) >= 0) opAtual = hashOp;
  renderTabs();
  renderPlanos();
  if (ORDEM.indexOf(hashOp) >= 0) {
    setTimeout(function () { document.getElementById("planos").scrollIntoView(); }, 100);
  }
})();
