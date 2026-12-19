/* =====================================================================
   CONFIGURAÇÃO DO SITE STEFANOS ROJAS
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.
   Depois de editar, salve e limpe o cache da hospedagem.
   ===================================================================== */
window.SITE_CONFIG = {

  /* ---------- Dados do representante ---------- */
  nome: "Stefanos Rojas",

  /* WhatsApp com DDI 55 + DDD + número, somente números.
     Exemplo: "5571999998888". Enquanto estiver vazio, os botões de
     WhatsApp levam o visitante para o formulário de cadastro. */
  whatsapp: "",

  email: "",           // ex.: "contato@stefanosrojas.com.br"
  instagram: "",       // ex.: "https://instagram.com/stefanosrojas"
  linkedin: "",        // ex.: "https://linkedin.com/in/stefanosrojas"

  /* ---------- Formulário (Google Formulários) ----------
     Preencha este bloco com o texto que o script
     google-forms/criar-formulario.gs mostra no final da execução.
     Passo a passo completo: google-forms/COMO-CRIAR-O-FORMULARIO.md

     Enquanto "actionUrl" estiver vazio, o formulário funciona em
     "modo de teste": não grava nada e, se houver WhatsApp configurado,
     envia os dados do cliente por WhatsApp. */
  googleForm: {
    actionUrl: "",
    campos: {
      segmento: "",
      tipoCliente: "",
      nome: "",
      whatsapp: "",
      email: "",
      cidade: "",
      uf: "",
      melhorHorario: "",
      solarImovel: "",
      solarConta: "",
      solarDistribuidora: "",
      solarTelhado: "",
      solarFinanciamento: "",
      veiculoTipo: "",
      veiculoModelo: "",
      veiculoAno: "",
      veiculoUso: "",
      veiculoPlaca: "",
      resImovel: "",
      resSituacao: "",
      resCep: "",
      observacoes: "",
      consentimento: "",
      origem: ""
    }
  }
};
