# Site Facilita Fibra (facilitafibra.com.br)

> Este repositório também guarda o site **stefanosrojas.com.br**, na pasta [`stefanosrojas/`](stefanosrojas/README.md). Ele é independente do site da Facilita Fibra.

Site de vendas de planos de internet para NIO Internet, TIM Ultra Fibra, VERO, VIVO e Claro.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal (textos, seções, rodapé com dados da empresa) |
| `css/style.css` | Visual. As cores da marca ficam no início do arquivo (`:root`) |
| `js/planos.js` | **Preços, planos, benefícios e números de WhatsApp.** Para atualizar ofertas, mexa só aqui |
| `js/app.js` | Funcionamento: abas por operadora, consulta de CEP, janela de contratação, WhatsApp |
| `js/consulta-nio-addon.js` | Complemento para a página atual `/consulta-nio/` |
| `img/` | Logomarca e ícones da aba do navegador |

## Regras de negócio aplicadas

1. **CEP do Estado de SP (01000-000 a 19999-999):** sempre mostra "Endereço viável para VIVO", com botão de WhatsApp, mesmo que a NIO apareça sem viabilidade.
2. **NIO:** o cliente é enviado para `https://facilitafibra.com.br/consulta-nio/?cep=...&numero=...`. Quando aparece "Endereço viável", o botão leva para o WhatsApp de contratação NIO.
3. **TIM, VERO, VIVO e Claro:** o cliente segue direto para o WhatsApp, com uma mensagem já preenchida com plano, CEP, número, endereço e tipo de cliente (PF ou empresa).
4. Em todo o site aparece que o primeiro pagamento é feito só 30 dias após a instalação, direto para a operadora.

O endereço completo é buscado no ViaCEP (serviço público e gratuito). Se o ViaCEP não responder, a regra de SP continua funcionando pela faixa de CEP.

## Como ver o site no computador

Baixe o arquivo `facilitafibra-site.zip`, extraia e dê dois cliques em `index.html`. Ele abre no navegador.

## Publicação na Hostinger (passo a passo)

O site é estático (HTML, CSS e JS). Vão para o servidor somente `index.html` e as pastas `css/`, `js/` e `img/` (é o conteúdo do arquivo `facilitafibra-site.zip`).

**Etapa 1. Backup**
1. Entre em hpanel.hostinger.com, abra **Sites** e clique em **Gerenciar** no facilitafibra.com.br.
2. Em **Arquivos > Backups**, gere um backup (ou baixe o mais recente) antes de mudar qualquer coisa.

**Etapa 2. Descobrir se o site atual é WordPress**
1. Abra **Arquivos > Gerenciador de arquivos** e entre na pasta `public_html`.
2. Se existirem `wp-config.php` e a pasta `wp-admin`, o site é WordPress: siga o caminho B. Se não, siga o caminho A.
3. Se já existirem pastas chamadas `css`, `js` ou `img` dentro de `public_html`, pare e confira antes de enviar, para não misturar arquivos.

**Caminho A. Site sem WordPress**
1. Renomeie o `index.html` atual (se houver) para `index-antigo.html`.
2. Clique em **Enviar** (ícone de seta para cima) e envie `facilitafibra-site.zip` para `public_html`.
3. Clique com o botão direito no zip, escolha **Extrair** e confirme a pasta `public_html`. Depois apague o zip.

**Caminho B. Site em WordPress (mais provável, por causa da página `/consulta-nio/`)**
1. Envie `facilitafibra-site.zip` para `public_html` e extraia ali, como no caminho A. O WordPress continua intacto.
2. Abra o arquivo `.htaccess` em `public_html` (se não aparecer, ative "mostrar arquivos ocultos" nas configurações do gerenciador) e coloque esta linha **no topo**, antes de tudo:
   ```
   DirectoryIndex index.html index.php
   ```
   Assim a página inicial passa a ser o novo site. O painel do WordPress (`/wp-admin/`) e as pastas próprias (`consulta-nio`, `viabilidade`, `organizadorplanilhas`) continuam funcionando.
3. Limpe o cache: no WordPress, plugin **LiteSpeed Cache > Limpar tudo** (se existir); no hPanel, **Desempenho > Gerenciador de cache > Limpar tudo**.
4. Para desfazer a qualquer momento: apague essa linha do `.htaccess`, e a página inicial antiga volta.

**Etapa 3. Ativar o complemento na página `/consulta-nio/`** (veja a seção abaixo)

**Etapa 4. Testar**
1. Abra https://facilitafibra.com.br em uma aba anônima, no computador e no celular.
2. Teste um CEP de SP (ex.: 01310-100): deve aparecer "Endereço viável para VIVO".
3. Clique em um plano NIO, consulte e confira se a página `/consulta-nio/` abre com CEP e número preenchidos.
4. Clique nos botões de WhatsApp e confira se a mensagem chega pronta.

**Para atualizar preços depois:** no Gerenciador de arquivos, abra `public_html/js/planos.js`, clique em **Editar**, altere os valores e salve. Depois limpe o cache.

## Página de consulta NIO (`/consulta-nio/`)

Para que essa página mostre o botão de WhatsApp após "Endereço viável" e o aviso da VIVO para CEPs de SP, adicione o script `js/consulta-nio-addon.js` no fim dessa página:

```html
<script src="/js/consulta-nio-addon.js"></script>
```

No servidor da Facilita Fibra, `/consulta-nio/` é uma pasta própria dentro de `public_html` (não é página do WordPress). Abra a pasta `public_html/consulta-nio`, edite o arquivo principal (`index.html` ou `index.php`) e cole a linha acima logo antes de `</body>`. Salve e limpe o cache.

O script reconhece sozinho os campos de CEP e número e o texto "Endereço viável". Se a sua página usar outras palavras para o resultado negativo, ajuste a lista `textosInviavel` no início do arquivo.
