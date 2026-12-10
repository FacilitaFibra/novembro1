# Site Facilita Fibra (facilitafibra.com.br)

Site de vendas de planos de internet para NIO Internet, TIM Ultra Fibra, VERO, VIVO e Claro.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal (textos, seções, rodapé com dados da empresa) |
| `css/style.css` | Visual. As cores da marca ficam no início do arquivo (`:root`) |
| `js/planos.js` | **Preços, planos, benefícios e números de WhatsApp.** Para atualizar ofertas, mexa só aqui |
| `js/app.js` | Funcionamento: abas por operadora, consulta de CEP, janela de contratação, WhatsApp |
| `consulta-nio/consulta-nio-addon.js` | Complemento para a página atual `/consulta-nio/` |

## Regras de negócio aplicadas

1. **CEP do Estado de SP (01000-000 a 19999-999):** sempre mostra "Endereço viável para VIVO", com botão de WhatsApp, mesmo que a NIO apareça sem viabilidade.
2. **NIO:** o cliente é enviado para `https://facilitafibra.com.br/consulta-nio/?cep=...&numero=...`. Quando aparece "Endereço viável", o botão leva para o WhatsApp de contratação NIO.
3. **TIM, VERO, VIVO e Claro:** o cliente segue direto para o WhatsApp, com uma mensagem já preenchida com plano, CEP, número, endereço e tipo de cliente (PF ou empresa).
4. Em todo o site aparece que o primeiro pagamento é feito só 30 dias após a instalação, direto para a operadora.

O endereço completo é buscado no ViaCEP (serviço público e gratuito). Se o ViaCEP não responder, a regra de SP continua funcionando pela faixa de CEP.

## Publicação

O site é estático (HTML, CSS e JS). Basta enviar `index.html`, `css/` e `js/` para a raiz do domínio:

- **Hospedagem com painel (cPanel, Hostinger, Locaweb etc.):** enviar os arquivos para `public_html` pelo gerenciador de arquivos. Faça backup do site atual antes.
- **Se o site atual for WordPress:** a página `/consulta-nio/` provavelmente é do WordPress. Nesse caso, não apague o WordPress. Opções:
  - colocar este site em uma página inicial do WordPress usando um bloco "HTML personalizado" (ou o plugin gratuito WPCode); ou
  - publicar este site na raiz e manter o WordPress respondendo em `/consulta-nio/` (pedir ao suporte da hospedagem).

## Página de consulta NIO (`/consulta-nio/`)

Para que essa página mostre o botão de WhatsApp após "Endereço viável" e o aviso da VIVO para CEPs de SP, adicione o script `consulta-nio/consulta-nio-addon.js` no fim dessa página:

```html
<script src="/js/consulta-nio-addon.js"></script>
```

(copie o arquivo para a pasta `js/` do servidor) ou cole o conteúdo dele dentro de `<script> ... </script>`. No WordPress, o plugin gratuito **WPCode** permite inserir o código só na página `/consulta-nio/`.

O script reconhece sozinho os campos de CEP e número e o texto "Endereço viável". Se a sua página usar outras palavras para o resultado negativo, ajuste a lista `textosInviavel` no início do arquivo.
