/**
 * =====================================================================
 *  CRIADOR AUTOMÁTICO DO FORMULÁRIO DE CADASTRO | SITE STEFANOS ROJAS
 * =====================================================================
 *  O que este script faz, na conta Google de quem executar:
 *   1. Cria o Google Formulário "Cadastro de interessados | Stefanos Rojas"
 *      com todas as perguntas que o site envia.
 *   2. Cria a planilha "Cadastros do site | Stefanos Rojas", ligada ao
 *      formulário, onde cada cadastro vira uma linha.
 *   3. Descobre sozinho os códigos de cada pergunta (entry.xxxx) e monta
 *      o texto pronto para colar no arquivo js/google-form.js do site
 *      (apagar tudo o que estiver no arquivo e colar no lugar).
 *      Esse texto aparece no "Registro de execução" e também na aba
 *      "Configuração do site" da planilha.
 *
 *  Como usar: veja o arquivo COMO-CRIAR-O-FORMULARIO.md (mesma pasta).
 *  Resumo: script.google.com > Novo projeto > colar este código >
 *  escolher a função criarFormulario > Executar > Autorizar.
 *
 *  Opcional: depois, execute ativarAvisoPorEmail para receber um e-mail
 *  a cada novo cadastro.
 * =====================================================================
 */

// E-mail que recebe o aviso de novo cadastro (vazio = e-mail da conta que executou)
var EMAIL_AVISO = "";

// Chave usada no site  |  Título da pergunta no Google Formulários
// ATENÇÃO: não altere as chaves da primeira coluna. Elas precisam ser
// iguais às usadas pelo site (js/formulario.js).
var CAMPOS = [
  ["segmento",           "Segmento de interesse"],
  ["tipoCliente",        "Tipo de cliente (pessoa física ou empresa)"],
  ["nome",               "Nome completo"],
  ["whatsapp",           "WhatsApp"],
  ["email",              "E-mail"],
  ["cidade",             "Cidade"],
  ["uf",                 "Estado (UF)"],
  ["melhorHorario",      "Melhor horário para contato"],
  ["solarImovel",        "Energia solar: local da instalação"],
  ["solarConta",         "Energia solar: valor médio da conta de luz"],
  ["solarDistribuidora", "Energia solar: distribuidora de energia"],
  ["solarTelhado",       "Energia solar: tipo de telhado ou local"],
  ["solarFinanciamento", "Energia solar: forma de pagamento de interesse"],
  ["veiculoTipo",        "Proteção veicular: tipo de veículo"],
  ["veiculoModelo",      "Proteção veicular: marca e modelo"],
  ["veiculoAno",         "Proteção veicular: ano do modelo"],
  ["veiculoUso",         "Proteção veicular: uso principal"],
  ["veiculoPlaca",       "Proteção veicular: placa"],
  ["resImovel",          "Proteção residencial: tipo de imóvel"],
  ["resSituacao",        "Proteção residencial: imóvel próprio ou alugado"],
  ["resCep",             "Proteção residencial: CEP do imóvel"],
  ["observacoes",        "Observações do cliente"],
  ["consentimento",      "Autorização de contato (LGPD)"],
  ["origem",             "Origem do cadastro (página e campanha)"]
];

function criarFormulario() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty("FORM_ID")) {
    throw new Error(
      "Este projeto já criou um formulário antes. Para ver de novo os códigos, execute a função mostrarConfiguracao. " +
      "Se quiser mesmo criar outro, execute primeiro a função esquecerFormularioAnterior."
    );
  }

  // 1. Formulário
  var form = FormApp.create("Cadastro de interessados | Stefanos Rojas");
  form.setDescription(
    "Formulário que recebe os cadastros do site stefanosrojas.com.br " +
    "(energia solar com a Geo Solares e proteção veicular e residencial com o Premium Clube). " +
    "As respostas chegam pelo site; não é preciso divulgar este link."
  );
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage("Cadastro recebido! Em breve Stefanos Rojas entra em contato.");
  try { form.setRequireLogin(false); } catch (e) { /* só existe em contas Google Workspace */ }

  var itens = {};
  CAMPOS.forEach(function (c) {
    // Todas as perguntas ficam como "resposta curta" e NÃO obrigatórias:
    // quem valida os dados é o site. Assim nenhum cadastro é recusado.
    itens[c[0]] = form.addTextItem().setTitle(c[1]);
  });

  // 2. Planilha ligada
  var planilha = SpreadsheetApp.create("Cadastros do site | Stefanos Rojas");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());

  // 3. Publica o formulário (necessário para aceitar respostas)
  try { form.setPublished(true); } catch (e) { /* contas antigas já nascem publicadas */ }
  try { form.setAcceptingResponses(true); } catch (e) {}

  props.setProperty("FORM_ID", form.getId());
  props.setProperty("PLANILHA_ID", planilha.getId());

  var bloco = montarBlocoConfig(form, itens);
  gravarNaPlanilha(planilha, bloco, form);

  Logger.log("============================================================");
  Logger.log("PRONTO! Formulário e planilha criados.");
  Logger.log("Formulário (edição): " + form.getEditUrl());
  Logger.log("Planilha de cadastros: " + planilha.getUrl());
  Logger.log("============================================================");
  Logger.log("COPIE TODO O TEXTO ABAIXO. NO SITE, ABRA O ARQUIVO js/google-form.js,");
  Logger.log("APAGUE TUDO O QUE ESTIVER LÁ E COLE ESTE TEXTO NO LUGAR.");
  Logger.log("============================================================");
  Logger.log("\n" + bloco);
  Logger.log("============================================================");
  Logger.log("O mesmo texto está na aba 'Configuração do site' da planilha.");
}

/** Mostra de novo o texto de configuração (caso tenha perdido). */
function mostrarConfiguracao() {
  var id = PropertiesService.getScriptProperties().getProperty("FORM_ID");
  if (!id) throw new Error("Nenhum formulário criado ainda. Execute criarFormulario.");
  var form = FormApp.openById(id);
  var itens = {};
  var porTitulo = {};
  CAMPOS.forEach(function (c) { porTitulo[c[1]] = c[0]; });
  form.getItems(FormApp.ItemType.TEXT).forEach(function (it) {
    var chave = porTitulo[it.getTitle()];
    if (chave) itens[chave] = it.asTextItem();
  });
  Logger.log("\n" + montarBlocoConfig(form, itens));
  Logger.log("Formulário: " + form.getEditUrl());
}

/** Libera o projeto para criar um formulário novo (o antigo não é apagado). */
function esquecerFormularioAnterior() {
  PropertiesService.getScriptProperties().deleteProperty("FORM_ID");
  PropertiesService.getScriptProperties().deleteProperty("PLANILHA_ID");
  Logger.log("Pronto. Agora você pode executar criarFormulario novamente.");
}

/** Liga o aviso por e-mail a cada novo cadastro. Execute uma única vez. */
function ativarAvisoPorEmail() {
  var id = PropertiesService.getScriptProperties().getProperty("FORM_ID");
  if (!id) throw new Error("Execute criarFormulario antes.");
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === "avisarNovoCadastro") ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger("avisarNovoCadastro").forForm(FormApp.openById(id)).onFormSubmit().create();
  Logger.log("Aviso por e-mail ativado para: " + (EMAIL_AVISO || Session.getEffectiveUser().getEmail()));
}

/** Executada automaticamente a cada cadastro (não execute manualmente). */
function avisarNovoCadastro(e) {
  var dados = {};
  e.response.getItemResponses().forEach(function (r) {
    dados[r.getItem().getTitle()] = r.getResponse();
  });
  var nome = dados["Nome completo"] || "Sem nome";
  var segmento = dados["Segmento de interesse"] || "";
  var whats = String(dados["WhatsApp"] || "").replace(/\D/g, "");
  if (whats && whats.indexOf("55") !== 0) whats = "55" + whats;

  var linhas = [];
  CAMPOS.forEach(function (c) {
    if (dados[c[1]]) linhas.push("<tr><td style='padding:4px 10px;color:#55657a'>" + c[1] + "</td><td style='padding:4px 10px'><b>" + dados[c[1]] + "</b></td></tr>");
  });
  var html =
    "<h2 style='color:#0b2545;font-family:Arial'>Novo cadastro no site</h2>" +
    "<table style='font-family:Arial;font-size:14px;border-collapse:collapse'>" + linhas.join("") + "</table>" +
    (whats ? "<p style='font-family:Arial'><a href='https://wa.me/" + whats + "' style='background:#1fa855;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none'>Chamar no WhatsApp agora</a></p>" : "");

  MailApp.sendEmail({
    to: EMAIL_AVISO || Session.getEffectiveUser().getEmail(),
    subject: "Novo cadastro: " + nome + " | " + segmento,
    htmlBody: html
  });
}

/* ---------------- funções internas ---------------- */

function montarBlocoConfig(form, itens) {
  // Monta uma resposta de teste preenchida para descobrir o código entry.xxxx de cada pergunta
  var resposta = form.createResponse();
  Object.keys(itens).forEach(function (chave) {
    resposta.withItemResponse(itens[chave].createResponse("CAMPO" + chave));
  });
  var urlPreenchida = resposta.toPrefilledUrl();
  var codigos = {};
  urlPreenchida.split("?")[1].split("&").forEach(function (par) {
    var kv = par.split("=");
    var valor = decodeURIComponent((kv[1] || "").replace(/\+/g, " "));
    if (kv[0].indexOf("entry.") === 0 && valor.indexOf("CAMPO") === 0) {
      codigos[valor.substring(5)] = kv[0];
    }
  });

  var acao = form.getPublishedUrl().replace(/\/viewform.*$/, "/formResponse");
  var linhas = CAMPOS.map(function (c) {
    return '    ' + c[0] + ': "' + (codigos[c[0]] || "") + '"';
  });
  return (
    "/* Gerado automaticamente pelo script criar-formulario.gs em " +
    Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm") + ". */\n" +
    "window.SITE_CONFIG = window.SITE_CONFIG || {};\n" +
    "window.SITE_CONFIG.googleForm = {\n" +
    '  actionUrl: "' + acao + '",\n' +
    "  campos: {\n" +
    linhas.join(",\n") + "\n" +
    "  }\n" +
    "};"
  );
}

function gravarNaPlanilha(planilha, bloco, form) {
  var aba = planilha.insertSheet("Configuração do site");
  aba.getRange("A1").setValue("Copie todo o conteúdo da célula A3. No site, abra o arquivo js/google-form.js, apague tudo e cole este texto no lugar.");
  aba.getRange("A2").setValue("Formulário: " + form.getEditUrl());
  aba.getRange("A3").setValue(bloco).setWrap(true).setFontFamily("Courier New");
  aba.setColumnWidth(1, 900);
}
