/* =========================================================
   FACILITA FIBRA - COMPLEMENTO DA PÁGINA /consulta-nio/

   O que este script faz na página de consulta já existente:
   1. Preenche CEP e número automaticamente quando o cliente vem
      do site (link ...consulta-nio/?cep=00000000&numero=123).
   2. Quando o resultado mostrar "Endereço viável", exibe o botão
      de WhatsApp para contratação NIO.
   3. Quando o CEP for do Estado de SP, sempre exibe o aviso de
      viabilidade VIVO, mesmo que a NIO apareça sem viabilidade.

   Como instalar: veja o arquivo README.md (seção "Página de consulta NIO").
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = {
    whatsappNioViavel:
      "https://wa.me/5521959155730?text=Gostaria%20de%20fazer%20a%20contrata%C3%A7%C3%A3o%20para%20internet%20no%20meu%20endere%C3%A7o%20j%C3%A1%20verifiquei%20que%20a%20disponibilidade%20no%20site%2C%20quero%20seguir%20para%20verificar%20a%20aprova%C3%A7%C3%A3o%20e%20agendamento",
    whatsappVivo: "5521959155730",
    siteVivoPlanos: "https://facilitafibra.com.br/#vivo",
    // Textos (sem acento, em minúsculas) que indicam resultado positivo e negativo
    textosViavel: ["endereco viavel"],
    textosInviavel: ["endereco inviavel", "endereco nao viavel", "sem viabilidade", "nao ha viabilidade", "indisponivel", "nao atende"],
    // Seletor opcional do elemento onde aparece o resultado (deixe vazio para busca automática)
    seletorResultado: ""
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ");
  }
  function soDigitos(s) { return String(s || "").replace(/\D/g, ""); }
  function cepEhSP(cep) {
    var n = parseInt(soDigitos(cep).slice(0, 5), 10);
    return n >= 1000 && n <= 19999;
  }

  /* ---------- estilo dos avisos ---------- */
  var css =
    ".ff-box{font-family:Poppins,system-ui,sans-serif;margin:16px 0;padding:18px;border-radius:16px;border:2px solid #e2e8f0;border-left:6px solid var(--c);background:#fff;box-shadow:0 10px 30px rgba(11,31,77,.1);animation:ffIn .35s ease}" +
    ".ff-box h3{margin:0 0 6px;color:var(--c);font-size:1.1rem}.ff-box p{margin:0 0 12px;color:#334155;font-size:.95rem;line-height:1.5}" +
    ".ff-btn{display:inline-block;padding:12px 20px;border-radius:999px;font-weight:700;text-decoration:none;margin:4px 6px 0 0}" +
    ".ff-wa{background:#25d366;color:#fff!important}.ff-gh{background:#fff;color:#0b1f4d!important;border:2px solid #e2e8f0}" +
    "@keyframes ffIn{from{opacity:0;transform:translateY(8px)}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- campos do formulário ---------- */
  function acharCampo(palavras) {
    var inputs = document.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) {
      var el = inputs[i];
      var id = norm([el.name, el.id, el.placeholder, el.getAttribute("aria-label")].join(" "));
      for (var j = 0; j < palavras.length; j++) if (id.indexOf(palavras[j]) >= 0) return el;
    }
    return null;
  }
  function campoCep() { return acharCampo(["cep"]); }
  function campoNumero() { return acharCampo(["numero", "number", "num"]); }

  function preencher(el, valor) {
    if (!el || !valor) return;
    var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(el, valor);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  var params = new URLSearchParams(location.search);
  var cepUrl = soDigitos(params.get("cep"));
  function cepAtual() {
    var c = campoCep();
    var v = soDigitos(c && c.value);
    return v.length === 8 ? v : cepUrl;
  }

  /* ---------- avisos ---------- */
  function areaResultado() {
    if (CONFIG.seletorResultado) {
      var r = document.querySelector(CONFIG.seletorResultado);
      if (r) return r;
    }
    var c = campoCep();
    var form = c && c.closest("form");
    return form ? form.parentNode : document.body;
  }

  function inserirBox(id, html, cor) {
    if (document.getElementById(id)) return;
    var div = document.createElement("div");
    div.id = id;
    div.className = "ff-box";
    div.style.setProperty("--c", cor);
    div.innerHTML = html;
    var area = areaResultado();
    var c = campoCep();
    var form = c && c.closest("form");
    if (form && form.parentNode === area) area.insertBefore(div, form.nextSibling);
    else area.appendChild(div);
    div.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function remover(id) {
    var el = document.getElementById(id);
    if (el) el.parentNode.removeChild(el);
  }

  function boxNio() {
    inserirBox("ff-nio",
      "<h3>✅ Endereço viável para NIO Internet</h3>" +
      "<p>Ótimo! Clique no botão abaixo para seguir com a aprovação e o agendamento da instalação pelo WhatsApp. O primeiro pagamento é feito somente 30 dias após a instalação.</p>" +
      '<a class="ff-btn ff-wa" target="_blank" rel="noopener" href="' + CONFIG.whatsappNioViavel + '">💬 Contratar NIO pelo WhatsApp</a>',
      "#16a34a");
  }

  function boxVivo(cep) {
    var msg = "Olá! Consultei meu endereço no site da Facilita Fibra e quero contratar VIVO.\nCEP: " +
      cep.slice(0, 5) + "-" + cep.slice(5) + "\nQuero seguir para verificar a aprovação e o agendamento.";
    inserirBox("ff-vivo",
      "<h3>✅ Endereço viável para VIVO</h3>" +
      "<p>Boa notícia! Há disponibilidade da <strong>VIVO</strong> para o seu endereço no Estado de São Paulo. Fale com um consultor para confirmar a aprovação e agendar a instalação. Primeiro pagamento só 30 dias após a instalação.</p>" +
      '<a class="ff-btn ff-wa" target="_blank" rel="noopener" href="https://wa.me/' + CONFIG.whatsappVivo + "?text=" + encodeURIComponent(msg) + '">💬 Contratar VIVO pelo WhatsApp</a>' +
      '<a class="ff-btn ff-gh" href="' + CONFIG.siteVivoPlanos + '">Ver planos VIVO</a>',
      "#7e22ce");
  }

  function textoPagina() {
    // ignora o texto dos próprios avisos
    var clone = document.body.cloneNode(true);
    var fora = clone.querySelectorAll("#ff-nio, #ff-vivo, script, style, noscript, template, [hidden], [style*='display:none'], [style*='display: none']");
    for (var i = 0; i < fora.length; i++) if (fora[i].parentNode) fora[i].parentNode.removeChild(fora[i]);
    return norm(clone.textContent);
  }

  function contem(texto, lista) {
    for (var i = 0; i < lista.length; i++) if (texto.indexOf(lista[i]) >= 0) return true;
    return false;
  }

  var cepJaAvaliado = "";
  function avaliar() {
    var t = textoPagina();
    var inviavel = contem(t, CONFIG.textosInviavel);
    var viavel = !inviavel && contem(t, CONFIG.textosViavel);
    if (viavel) boxNio(); else remover("ff-nio");

    var cep = cepAtual();
    if (cep !== cepJaAvaliado) { remover("ff-vivo"); cepJaAvaliado = cep; }
    // CEP de SP: sempre informar viabilidade VIVO depois que houver um resultado de consulta
    if (cep && cepEhSP(cep) && (viavel || inviavel)) boxVivo(cep);
  }

  var agendado = null;
  function agendar() {
    if (agendado) return;
    agendado = setTimeout(function () { agendado = null; avaliar(); }, 300);
  }

  function iniciar() {
    preencher(campoCep(), cepUrl.length === 8 ? cepUrl.slice(0, 5) + "-" + cepUrl.slice(5) : "");
    preencher(campoNumero(), params.get("numero") || "");
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var alvo = muts[i].target;
        if (alvo.closest && alvo.closest(".ff-box")) continue;
        agendar();
        return;
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    agendar();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
