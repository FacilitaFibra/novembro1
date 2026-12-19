/* Funcionamento geral: menu do celular, links de WhatsApp, contatos e ano do rodapé.
   Os dados vêm de js/config.js. Não é preciso editar este arquivo. */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var numero = String(CFG.whatsapp || "").replace(/\D/g, "");
  var temWhats = numero.length >= 12;

  function iniciar() {
    // Menu do celular
    var botao = document.querySelector(".menu-botao");
    var nav = document.getElementById("menu");
    if (botao && nav) {
      botao.addEventListener("click", function () {
        var aberto = nav.classList.toggle("aberto");
        botao.setAttribute("aria-expanded", aberto ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("aberto");
          botao.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Botões de WhatsApp: <a data-whats="mensagem">. Sem número configurado, levam ao cadastro.
    document.querySelectorAll("[data-whats]").forEach(function (a) {
      var msg = a.getAttribute("data-whats") || ("Olá, " + (CFG.nome || "Stefanos") + "! Vim pelo site e quero um orçamento.");
      if (temWhats) {
        a.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg);
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.href = a.getAttribute("data-sem-whats") || "#cadastro";
      }
    });
    var flutuante = document.querySelector(".whats-flutuante");
    if (flutuante && !temWhats) flutuante.hidden = true;

    // Contatos no rodapé
    var lista = document.querySelector("[data-contatos]");
    if (lista) {
      var itens = [];
      if (temWhats) itens.push('<li><a href="https://wa.me/' + numero + '" target="_blank" rel="noopener">WhatsApp: ' + formatarTel(numero) + "</a></li>");
      if (CFG.email) itens.push('<li><a href="mailto:' + CFG.email + '">' + CFG.email + "</a></li>");
      if (CFG.instagram) itens.push('<li><a href="' + CFG.instagram + '" target="_blank" rel="noopener">Instagram</a></li>');
      if (CFG.linkedin) itens.push('<li><a href="' + CFG.linkedin + '" target="_blank" rel="noopener">LinkedIn</a></li>');
      itens.push('<li><a href="cadastro.html">Formulário de cadastro</a></li>');
      lista.innerHTML = itens.join("");
    }

    var ano = document.querySelectorAll("[data-ano]");
    ano.forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // Sombra no topo ao rolar
    var header = document.querySelector(".header");
    if (header) {
      var aoRolar = function () { header.classList.toggle("header--rolado", window.scrollY > 10); };
      window.addEventListener("scroll", aoRolar, { passive: true });
      aoRolar();
    }
  }

  function formatarTel(n) {
    var d = n.replace(/^55/, "");
    if (d.length === 11) return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
    if (d.length === 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
    return n;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
