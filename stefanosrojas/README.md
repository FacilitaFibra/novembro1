# Site Stefanos Rojas (stefanosrojas.com.br)

Site do representante Stefanos Rojas, agente autorizado em dois segmentos:

- **Energia solar**, com a Geo Solares Energia Solar
- **Proteção veicular e residencial**, com o Premium Clube (Clube Premium de Autogestão)

O site é estático (HTML, CSS e JavaScript): não precisa de WordPress, banco de dados nem plugins.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home: apresenta o Stefanos, junta as duas empresas, números, como funciona, FAQ e formulário com escolha do segmento |
| `energia-solar.html` | Página da Geo Solares: perfis atendidos, passo a passo (análise, projeto, financiamento, instalação, homologação), vantagens, FAQ e formulário já em "Energia solar" |
| `protecao-veicular-residencial.html` | Página do Premium Clube: perfis de veículos, autogestão, adesão, proteção residencial, canais oficiais e antifraude, FAQ e formulário já em "Proteção veicular" |
| `cadastro.html` | Página só com o formulário. Ideal para links de anúncios e WhatsApp |

## Arquivos de apoio

| Arquivo | Para que serve |
|---|---|
| `js/config.js` | **Arquivo de edição do dia a dia**: WhatsApp, e-mail e redes sociais |
| `js/google-form.js` | Ligação com o Google Formulários. Para ligar, apague tudo e cole o texto gerado pelo script do Google |
| `js/formulario.js` | Formulário dinâmico (muda as perguntas conforme o segmento escolhido) |
| `js/site.js` | Menu do celular, botões de WhatsApp, contatos do rodapé |
| `css/style.css` | Visual. As cores da marca ficam no início do arquivo (`:root`) |
| `img/` | Logomarca, emblema e ícones |
| `google-forms/criar-formulario.gs` | Script que cria o Google Formulário e a planilha na conta do Stefanos |
| `google-forms/COMO-CRIAR-O-FORMULARIO.md` | Passo a passo para ligar o formulário |

## Logomarca

| Arquivo | Uso |
|---|---|
| `img/logo-stefanos-rojas.png` | Horizontal, fundo transparente, para fundos claros |
| `img/logo-stefanos-rojas-branca.png` | Horizontal, letras brancas, para fundos escuros |
| `img/logo-stefanos-rojas-fundo-azul.png` | Horizontal com fundo azul (redes sociais, assinatura de e-mail, prévia de links) |
| `img/logo-stefanos-rojas-vertical.png` | Vertical, para foto de perfil, cartão e materiais impressos |
| `img/logo-stefanos-rojas-vertical-branca.png` | Vertical, letras brancas, para fundos escuros (usada no lugar da foto enquanto ela não for enviada) |
| `img/emblema.svg` | Só o escudo, em vetor (pode ser ampliado sem perder qualidade) |
| `img/icone-512.png` | Emblema quadrado, para foto de perfil do WhatsApp Business |

Conceito: o **escudo** representa a proteção veicular e residencial; o **sol nascendo sobre a placa solar** representa a energia solar. Cores: azul-marinho (confiança) e laranja-dourado (energia).

## Fotos e ilustrações das páginas

As imagens ficam em `img/fotos/`, cada uma em dois formatos: `.webp` (mais leve, usado pelos navegadores modernos) e `.jpg` (reserva para navegadores antigos). Para trocar uma imagem, substitua os dois arquivos mantendo o mesmo nome.

| Imagem | Onde aparece | Contexto dado no site |
|---|---|---|
| `solar-casa-ilustracao` | Home, cartão Energia Solar | Casa com placas solares e carro elétrico |
| `protecao-familia-carro` | Home, cartão Proteção; página Proteção, seção "Para a família" | Proteção do carro da família |
| `solar-consultoria` | Home, "Atendimento consultivo"; página Solar, "O que eu faço por você" | Proposta explicada com calma |
| `solar-residencia` | Home, galeria; página Solar, topo | Sistema residencial completo |
| `protecao-noite-estrada` | Home, galeria; página Proteção, "Assistência 24 horas" | Socorro de madrugada na rodovia |
| `protecao-familia-casa` | Home, galeria; página Proteção, "Proteção residencial" | Casa protegida, família tranquila |
| `solar-como-funciona` | Página Solar, "Do telhado à tomada" | Caminho da energia, com 5 passos explicados |
| `solar-industria` e `solar-empresas-ilustracao` | Página Solar, "Empresas e grandes consumos" | Galpões e estacionamentos gerando energia |
| `solar-beneficios` | Página Solar, "Vantagens" | Economia e sustentabilidade |
| `protecao-guincho-estrada` | Página Proteção, topo | Assistência 24h na estrada |
| `protecao-socorro-mecanico` | Página Proteção, "Assistência 24 horas" | Socorro mecânico no local |
| `protecao-assistencia-residencial` | Página Proteção, "Proteção residencial" | Imprevistos em casa (confirmar assistências do plano) |

As legendas evitam prometer coberturas não confirmadas: guincho, socorro e assistências residenciais aparecem sempre "conforme o plano".

## Primeiros ajustes (antes de publicar)

1. **Formulário:** siga `google-forms/COMO-CRIAR-O-FORMULARIO.md` (ou o guia para o cliente `GUIA-FORMULARIO-E-WHATSAPP.pdf`). Enquanto não for feito, o formulário mostra o aviso "modo de teste" e não grava os cadastros.
2. **WhatsApp e contatos:** em `js/config.js`, preencha `whatsapp` (só números, com 55 e DDD, ex.: `5571999998888`), `email`, `instagram` e `linkedin`. Sem WhatsApp, os botões levam para o formulário e o botão verde flutuante fica escondido.
3. **Foto:** salve uma foto profissional do Stefanos, em pé (formato retrato), como `img/foto-stefanos.jpg`. Ela aparece sozinha na seção "Quem vai te atender". Sem foto, aparece a logomarca em branco sobre fundo azul.

## Pontos para confirmar antes de publicar

- [ ] **Grafia do nome.** No pedido apareceram "Stefanos", "Stefano" e "Stephanos". O site e a logomarca usam **Stefanos Rojas**, igual ao domínio. Se for outra grafia, avise para ajustar textos e logomarca.
- [ ] **Autorização das parceiras.** Confirmar com a Geo Solares e o Premium Clube a forma correta de se apresentar ("agente autorizado", "correspondente" ou "representante") e o uso dos nomes, CNPJs e números.
- [ ] **SUSEP.** O site do Premium Clube cita "Selo SUSEP, associação cadastrada". Este site **não** menciona a SUSEP de propósito. Só incluir depois de confirmar a redação com o compliance do Premium Clube.
- [ ] **Proteção residencial.** O site oferece cotação residencial sem detalhar coberturas. Confirmar com o Premium Clube quais planos residenciais existem hoje e, se quiser, detalhar na página.
- [ ] **Orçamento sem custo.** A Home diz que o orçamento é sem custo e sem compromisso. Confirmar se é a política do Stefanos.
- [ ] **Dados das empresas.** Os números (desde 2015, +3.000 projetos, +11 anos, telefones da central) vieram do perfil enviado. Conferir nos sites oficiais na data da publicação.

## Publicação na Hostinger (domínio novo stefanosrojas.com.br)

Guia ilustrado e mais detalhado: [`PASSO-A-PASSO-HOSTINGER.pdf`](PASSO-A-PASSO-HOSTINGER.pdf). Arquivo pronto para enviar: [`stefanosrojas-site.zip`](stefanosrojas-site.zip) (download direto: https://github.com/facilitafibra/novembro1/raw/claude/serene-bell-q95duz/stefanosrojas/stefanosrojas-site.zip).

**Etapa 1. Domínio e hospedagem**
1. Se o domínio ainda não estiver registrado, registre no Registro.br ou na própria Hostinger.
2. No hPanel (hpanel.hostinger.com), em **Sites > Adicionar site**, escolha **Site vazio / Outro** e informe `stefanosrojas.com.br`. Se o plano for o mesmo da Facilita Fibra, ele vira um site adicional.
3. Se o domínio foi registrado fora da Hostinger, aponte os servidores DNS para os que o hPanel indicar (ex.: `ns1.dns-parking.com` e `ns2.dns-parking.com`). A propagação pode levar algumas horas.

**Etapa 2. Enviar os arquivos**
1. Em **Arquivos > Gerenciador de arquivos** do site stefanosrojas.com.br, abra a pasta `public_html`.
2. Apague o `default.php` (página padrão da Hostinger), se existir.
3. Clique em **Enviar** e envie o arquivo `stefanosrojas-site.zip`.
4. Clique com o botão direito no zip, escolha **Extrair** e confirme a pasta `public_html`. Os arquivos `index.html`, `energia-solar.html` etc. precisam ficar **direto** dentro de `public_html` (não dentro de outra pasta). Depois apague o zip.
5. A pasta `google-forms/` e o `README.md` não precisam ir para o servidor (se forem, não atrapalham).

**Etapa 3. Segurança e teste**
1. Em **Segurança > SSL**, ative o certificado gratuito para o endereço abrir com `https://`.
2. Abra https://stefanosrojas.com.br em aba anônima, no computador e no celular.
3. Faça um cadastro de teste em cada segmento e confira se chegou na planilha.

**Para atualizar depois:** edite `public_html/js/config.js` pelo Gerenciador de arquivos (botão **Editar**), salve e limpe o cache em **Desempenho > Gerenciador de cache**.

## Como acompanhar os resultados

- **Planilha de cadastros:** cada linha traz o segmento e a coluna "Origem do cadastro", com a página e a campanha.
- **Links de anúncio com UTM:** use links como
  `https://stefanosrojas.com.br/cadastro.html?segmento=solar&utm_source=instagram&utm_campaign=solar-itabuna-dez`
  O `segmento=solar` (ou `veicular`, `residencial`) já abre o formulário no segmento certo, e a campanha fica registrada na planilha. Assim dá para saber quantos cadastros cada anúncio gerou.
- **Painel:** ligue a planilha ao **Looker Studio** (gratuito) para ver cadastros por segmento, cidade, estado e campanha.
- **Google Analytics e Pixel da Meta:** cole os códigos no lugar indicado pelo comentário `<!-- Espaço para Google Analytics... -->` no topo de cada página. O formulário já dispara o evento `Lead` (Meta) e `generate_lead` (Google) quando o cadastro é enviado.

## Comparação de ferramentas (custo-benefício)

Valores aproximados em dezembro de 2026. Confirme os preços e se os planos gratuitos continuam disponíveis antes de contratar.

**Hospedagem do site**

| Opção | Custo | Vantagens | Limitações |
|---|---|---|---|
| Hostinger (já usada na Facilita Fibra) | Plano compartilhado, em geral entre R$ 10 e R$ 30 por mês em promoção | Suporte em português, SSL grátis, e-mail profissional (contato@stefanosrojas.com.br), vários sites no mesmo plano | Pago; renovação costuma ser mais cara que o preço promocional |
| Cloudflare Pages | Grátis | Rápido, SSL grátis, sem limite prático de visitas para um site como este | Sem e-mail profissional; configuração um pouco mais técnica |
| GitHub Pages | Grátis | Simples para sites estáticos, aceita domínio próprio | Sem suporte, sem e-mail; exige conta no GitHub |

**Recomendação:** se o plano atual da Hostinger aceitar mais um site, use-o: custo extra zero ou baixo, e ainda ganha e-mail com o domínio. Caso contrário, Cloudflare Pages é a melhor opção gratuita.

**Captação de cadastros**

| Opção | Custo | Vantagens | Limitações |
|---|---|---|---|
| Google Formulários + Planilhas (usado neste site) | Grátis | Sem limite prático de respostas, planilha automática, aviso por e-mail, liga no Looker Studio | Precisa de uma etapa de configuração (já documentada) |
| Tally | Plano grátis generoso | Formulários bonitos e fáceis | Os dados ficam na plataforma; integrações avançadas são pagas |
| Jotform | Plano grátis com limite mensal baixo de envios | Muitos modelos prontos | Para volume maior, o plano pago fica caro para uma operação individual |

**Recomendação:** Google Formulários, como foi feito. Quando o volume crescer, a mesma planilha pode alimentar um CRM (ex.: planos grátis do HubSpot ou Bitrix24, ou CRMs pagos de baixo custo como Agendor e Moskit) por automação no Make ou n8n.
