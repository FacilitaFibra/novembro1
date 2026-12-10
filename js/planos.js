/* =========================================================
   FACILITA FIBRA - CADASTRO DE PLANOS E CONFIGURAÇÕES
   Para mudar preços, benefícios ou números de WhatsApp,
   altere somente este arquivo.
   ========================================================= */

window.FF_CONFIG = {
  // Página do sistema de consulta de viabilidade NIO
  consultaNioUrl: "https://facilitafibra.com.br/consulta-nio/",

  // Link de WhatsApp para contratação NIO após "Endereço viável"
  whatsappNioViavel:
    "https://wa.me/5521959155730?text=Gostaria%20de%20fazer%20a%20contrata%C3%A7%C3%A3o%20para%20internet%20no%20meu%20endere%C3%A7o%20j%C3%A1%20verifiquei%20que%20a%20disponibilidade%20no%20site%2C%20quero%20seguir%20para%20verificar%20a%20aprova%C3%A7%C3%A3o%20e%20agendamento",

  // Número de WhatsApp de atendimento por operadora (somente números, com 55 + DDD)
  whatsapp: {
    geral: "5521959155730",
    nio: "5521959155730",
    tim: "5521959155730",
    vero: "5521959155730",
    vivo: "5521959155730",
    claro: "5521959155730"
  },
  telefoneExibicao: "(21) 95915-5730"
};

window.FF_OPERADORAS = {
  nio: {
    nome: "NIO Internet",
    cor: "#16a34a",
    resumo: "Fibra com preço fixo até jan/2030, instalação e modem grátis.",
    observacao: "Preços no débito em conta ou boleto. Desconto de R$ 15 no cartão de crédito. Preços fixos até jan/2030.",
    consultaPropria: true
  },
  tim: {
    nome: "TIM Ultra Fibra",
    cor: "#1d4ed8",
    resumo: "Ultrafibra e Ultracombo (fibra + pós-pago) com streaming incluso.",
    observacao: "Valores do TIM Ultrafibra válidos para pagamento no débito automático. Modem Wi-Fi grátis."
  },
  vero: {
    nome: "VERO",
    cor: "#db2777",
    resumo: "Fibra, celular e streaming em um só plano.",
    observacao: "Ofertas válidas para Juiz de Fora (MG) e regiões atendidas pela VERO. Consulte a disponibilidade."
  },
  vivo: {
    nome: "VIVO",
    cor: "#7e22ce",
    resumo: "Vivo Fibra e combos Vivo Total com cobertura Starlink.",
    observacao: "Taxa de habilitação gratuita. Combos Vivo Total a partir dos valores indicados. Condições confirmadas no atendimento."
  },
  claro: {
    nome: "Claro",
    cor: "#dc2626",
    resumo: "Claro Fibra com Globoplay e Claro Multi (fibra + pós): até 40% de desconto, tudo na mesma fatura.",
    observacao: "Claro Multi: Passaporte Américas (celular em 46 países sem custo adicional), vantagens Claro clube e smartphones 5G com desconto. Ofertas por tempo limitado, sujeitas à disponibilidade na sua cidade."
  }
};

/* Cada plano: op (operadora), nome, velocidade, preco, de (preço anterior, opcional),
   selo (opcional), destaque (true/false), itens (lista de benefícios) */
window.FF_PLANOS = [
  /* ---------------- NIO ---------------- */
  { op: "nio", nome: "Fibra", velocidade: "600 MEGA", preco: 110.0,
    itens: ["Roteador Wi-Fi 5", "Skeelo eBooks e Audiobooks", "Jornais Estadão", "Revistas Veja"] },
  { op: "nio", nome: "Essencial", velocidade: "800 MEGA", preco: 140.0,
    itens: ["Roteador Wi-Fi 6 (nova geração)", "Chip com 10 GB de internet 5G e chamadas ilimitadas", "Skeelo eBooks e Audiobooks", "Negócios e Cultura, Jornais Estadão", "Revistas Marie Claire, Glamour e GQ"] },
  { op: "nio", nome: "Super", velocidade: "1 GIGA", preco: 170.0, selo: "Mais vendido", destaque: true,
    itens: ["Roteador Wi-Fi 6 (nova geração)", "Chip com 20 GB de internet 5G e chamadas ilimitadas", "Globoplay 12 meses incluído", "Skeelo, Negócios e Cultura, Estadão", "Revistas Veja, Marie Claire, Glamour e GQ"] },
  { op: "nio", nome: "Ultra", velocidade: "1 GIGA", preco: 200.0, selo: "Completo",
    itens: ["Roteador Wi-Fi 6 + 1 ponto extra Wi-Fi 6 Mesh", "2 chips com 20 GB de internet 5G cada", "Globoplay 12 meses incluído", "Skeelo, Negócios e Cultura", "Jornais Estadão, O Dia e Meia Hora", "Revistas Veja, Marie Claire, Glamour e GQ"] },

  /* ---------------- TIM ---------------- */
  { op: "tim", nome: "Ultrafibra Ultra Oferta", velocidade: "1 GIGA", preco: 99.99, de: 189.99, selo: "Ultra oferta", destaque: true,
    itens: ["Wi-Fi 6 grátis", "Paramount+ incluso", "Aya incluso", "Valor no débito automático"] },
  { op: "tim", nome: "Ultrafibra", velocidade: "600 MEGA", preco: 109.99, de: 149.99,
    itens: ["Wi-Fi grátis", "Paramount+ incluso", "Aya incluso", "Valor no débito automático"] },
  { op: "tim", nome: "Ultrafibra", velocidade: "600 MEGA", preco: 119.99, de: 159.99,
    itens: ["Wi-Fi grátis", "Globoplay incluso", "Aya incluso", "Valor no débito automático"] },
  { op: "tim", nome: "Ultrafibra", velocidade: "800 MEGA", preco: 129.99, de: 169.99,
    itens: ["Wi-Fi grátis", "YouTube incluso", "Aya incluso", "Valor no débito automático"] },
  { op: "tim", nome: "Ultrafibra", velocidade: "1 GIGA", preco: 159.99, de: 219.99,
    itens: ["Wi-Fi 6 grátis", "HBO Max incluso", "Aya incluso", "Valor no débito automático"] },
  { op: "tim", nome: "Ultracombo (Fibra + Pós)", velocidade: "600 MEGA + 65 GB", preco: 99.99, selo: "Ultra oferta",
    itens: ["Fibra 600 Mega + plano pós-pago 65 GB", "Modem Wi-Fi incluso", "Aya Books, Aya Audio e Aya Ensinar"] },
  { op: "tim", nome: "Ultracombo (Fibra + Pós)", velocidade: "1 GIGA + 70 GB", preco: 149.99,
    itens: ["Fibra 1 Giga + plano pós-pago 70 GB", "Modem Wi-Fi incluso", "Aya Books, Deezer e Paramount+"] },

  /* ---------------- VERO ---------------- */
  { op: "vero", nome: "Internet Fibra", velocidade: "550 MEGA", preco: 114.99, itens: ["Internet fibra"] },
  { op: "vero", nome: "Internet Fibra", velocidade: "700 MEGA", preco: 124.99, itens: ["Internet fibra"] },
  { op: "vero", nome: "Fibra + Móvel", velocidade: "850 MEGA", preco: 129.99, selo: "Atualizado",
    itens: ["Internet fibra 850 Mega", "Móvel 30 GB"] },
  { op: "vero", nome: "Fibra + Disney+", velocidade: "800 MEGA", preco: 152.99,
    itens: ["Disney+ com anúncios", "Móvel 30 GB"] },
  { op: "vero", nome: "Fibra + HBO Max", velocidade: "800 MEGA", preco: 152.99,
    itens: ["HBO Max com anúncios", "Móvel 30 GB"] },
  { op: "vero", nome: "Fibra + Prime Video", velocidade: "800 MEGA", preco: 154.99,
    itens: ["Prime Video", "Móvel 30 GB"] },
  { op: "vero", nome: "Pro Game", velocidade: "850 MEGA", preco: 164.9, selo: "Para gamers",
    itens: ["Prime Video + One Play + ExitLag", "Wi-Fi Mesh", "Móvel 60 GB"] },
  { op: "vero", nome: "Pro One", velocidade: "850 MEGA", preco: 164.9, destaque: true, selo: "Mais streaming",
    itens: ["Disney+ com anúncios + HBO Max + Globoplay", "Wi-Fi Mesh", "Móvel 60 GB"] },
  { op: "vero", nome: "Pro Max Família", velocidade: "900 MEGA", preco: 229.99,
    itens: ["Wi-Fi 7", "Prime Video + HBO Max + Globoplay Premium", "Família 100 GB"] },
  { op: "vero", nome: "Pro Max VIP", velocidade: "900 MEGA", preco: 329.99, selo: "VIP",
    itens: ["Wi-Fi 7", "Netflix, Disney+, HBO Max, Globoplay e Prime Video", "Família 100 GB"] },

  /* ---------------- VIVO ---------------- */
  { op: "vivo", nome: "Vivo Fibra", velocidade: "600 MEGA", preco: 100.0,
    itens: ["Banda larga fibra", "Taxa de habilitação gratuita"] },
  { op: "vivo", nome: "Vivo Fibra", velocidade: "700 MEGA", preco: 150.0,
    itens: ["Banda larga fibra", "Taxa de habilitação gratuita"] },
  { op: "vivo", nome: "Vivo Fibra", velocidade: "1 GIGA", preco: 200.0,
    itens: ["Banda larga fibra", "Taxa de habilitação gratuita"] },
  { op: "vivo", nome: "Vivo Total Pro", velocidade: "600 MEGA + 100 GB", preco: 160.0, aPartir: true, destaque: true, selo: "Combo",
    itens: ["Vivo Fibra 600 Mega", "Móvel 100 GB (60 GB + 40 GB de bônus)", "Ligações e SMS inclusos, Vivo Travel Américas", "Gemini grátis por 6 meses", "Cobertura Starlink inclusa"] },
  { op: "vivo", nome: "Vivo Total Ultra", velocidade: "700 MEGA + 100 GB", preco: 170.0, aPartir: true, selo: "Combo",
    itens: ["Vivo Fibra 700 Mega", "Móvel 100 GB (70 GB + 30 GB de bônus)", "Ligações e SMS inclusos, Vivo Travel Américas", "Gemini grátis por 6 meses", "Cobertura Starlink inclusa"] },

  /* ---------------- CLARO ---------------- */
  { op: "claro", nome: "Claro Fibra", velocidade: "350 MEGA", preco: 89.9,
    itens: ["Globoplay incluso", "Wi-Fi e instalação grátis", "Apps inclusos: Claro banca, McAfee e Claro vídeo"] },
  { op: "claro", nome: "Claro Fibra", velocidade: "750 MEGA", preco: 99.9, selo: "Oferta limitada", destaque: true,
    itens: ["Globoplay incluso", "Conexão mais rápida com Wi-Fi 6", "Apps inclusos: Claro banca, McAfee e Claro vídeo"] },
  { op: "claro", nome: "Claro Fibra + Wi-Fi Mesh", velocidade: "750 MEGA", preco: 129.9, selo: "Casa toda",
    itens: ["Globoplay incluso", "Wi-Fi e instalação grátis", "2 extensores Wi-Fi Mesh: sinal forte em todos os cômodos", "Apps inclusos: Claro banca, McAfee e Claro vídeo"] },
  { op: "claro", nome: "Claro Multi (Fibra + Pós)", velocidade: "500 MEGA + 100 GB", preco: 129.9, selo: "Oferta limitada",
    itens: ["Globoplay incluso", "Wi-Fi e instalação grátis", "Claro pós 100 GB com 5G", "Nuvem iCloud+ ou Google One", "Claro tv+ Streamings por 2 meses: Netflix, Prime Video, HBO Max, Disney+ e Apple TV+", "Passaporte Américas"] },
  { op: "claro", nome: "Claro Multi (Fibra + Pós)", velocidade: "750 MEGA + 100 GB", preco: 159.9, selo: "Claro Multi", destaque: true,
    itens: ["Globoplay incluso", "Conexão mais rápida com Wi-Fi 6", "Claro pós 100 GB com 5G", "Nuvem iCloud+ ou Google One", "Claro tv+ Streamings por 2 meses: Netflix, Prime Video, HBO Max, Disney+ e Apple TV+", "Passaporte Américas"] },
  { op: "claro", nome: "Claro Multi (Fibra + Pós)", velocidade: "1 GIGA + 100 GB", preco: 179.9, selo: "Oferta limitada",
    itens: ["Globoplay incluso", "Conexão mais rápida com Wi-Fi 6", "Claro pós 100 GB com 5G", "Nuvem iCloud+ ou Google One", "Claro tv+ Streamings por 2 meses: Netflix, Prime Video, HBO Max, Disney+ e Apple TV+", "Passaporte Américas"] },
  { op: "claro", nome: "Claro Fibra + TV", velocidade: "750 MEGA + tv+ Box", preco: 239.9, selo: "Oferta limitada",
    itens: ["Globoplay incluso", "Conexão mais rápida com Wi-Fi 6", "Claro tv+ Box: mais de 120 canais ao vivo", "Apps no Box: Disney+, Prime Video, Netflix, Globoplay, Apple TV+ e HBO Max", "Apps inclusos: Claro banca, McAfee e Claro vídeo"] },
  { op: "claro", nome: "Claro Multi + TV", velocidade: "750 MEGA + 100 GB + tv+ Box", preco: 269.9, selo: "Completo",
    itens: ["Globoplay incluso", "Conexão mais rápida com Wi-Fi 6", "Claro pós 100 GB com 5G", "Nuvem iCloud+ ou Google One", "Claro tv+ Box com Disney+, Prime Video, Netflix, Globoplay, Apple TV+ e HBO Max", "Passaporte Américas"] },
  { op: "claro", nome: "Claro Empresas", velocidade: "Para CNPJ", preco: null, sobConsulta: true,
    itens: ["Internet para CNPJ", "Linhas móveis para equipe", "Atendimento dedicado para empresas"] }
];
