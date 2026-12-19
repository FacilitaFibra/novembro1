# Como ligar o formulário do site ao Google Formulários

O formulário do site já está pronto. Falta só criar o Google Formulário **na conta Google do Stefanos** e colar o texto gerado no arquivo `js/google-form.js`. Isso leva cerca de 10 minutos e não exige conhecimento técnico.

Existem dois caminhos. O **Caminho A** é o recomendado: um script faz tudo sozinho. O **Caminho B** é manual, para quem preferir não usar script.

---

## Caminho A (recomendado): criação automática com script

### Etapa 1. Abrir o editor de scripts do Google
1. Entre na conta Google que vai receber os cadastros (a do Stefanos).
2. Acesse **script.google.com**.
3. Clique em **Novo projeto**.
4. No alto, clique em "Projeto sem título" e renomeie para `Formulário site Stefanos Rojas`.

### Etapa 2. Colar o script
1. Apague todo o texto que aparece no editor (`function myFunction() {...}`).
2. Abra o arquivo `google-forms/criar-formulario.gs` deste projeto, copie **todo** o conteúdo e cole no editor.
3. Clique no ícone de disquete (**Salvar**).

### Etapa 3. Executar
1. Na barra de cima, ao lado de "Depurar", escolha a função **criarFormulario**.
2. Clique em **Executar**.
3. Na primeira vez o Google pede autorização:
   - Clique em **Revisar permissões** e escolha a conta.
   - Pode aparecer "O Google não verificou este app". Isso é normal para scripts pessoais. Clique em **Avançado** e depois em **Acessar Formulário site Stefanos Rojas (não seguro)**.
   - Clique em **Permitir**. O script só mexe no formulário e na planilha que ele mesmo cria.
4. Aguarde a mensagem "Execução concluída" no **Registro de execução** (parte de baixo da tela).

### Etapa 4. Copiar os códigos para o site
1. No Registro de execução aparece um texto que começa com `/* Gerado automaticamente` e termina com `};`. O mesmo texto fica salvo na planilha **Cadastros do site | Stefanos Rojas**, aba **Configuração do site**, célula A3. Copie **todo** o texto.
2. Abra o arquivo `js/google-form.js` do site (na Hostinger: **Gerenciador de arquivos > public_html > js > google-form.js > Editar**).
3. **Apague tudo** o que estiver no arquivo (Ctrl + A e depois Delete) e cole o texto copiado (Ctrl + V).
4. Salve o arquivo e limpe o cache da hospedagem. Pronto: o formulário do site passa a gravar na planilha.

Exemplo de como o arquivo fica depois de colar (os números serão outros):

```js
/* Gerado automaticamente pelo script criar-formulario.gs em 20/12/2026 10:15. */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.googleForm = {
  actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc.../formResponse",
  campos: {
    segmento: "entry.123456789",
    tipoCliente: "entry.987654321",
    ...
  }
};
```

### Etapa 5 (opcional, recomendada). Receber e-mail a cada cadastro
1. No mesmo editor, escolha a função **ativarAvisoPorEmail** e clique em **Executar**.
2. Autorize de novo, se pedir.
3. A partir daí, cada novo cadastro chega por e-mail com todos os dados e um botão **Chamar no WhatsApp agora**. Isso ajuda a responder rápido, que é o que mais aumenta a conversão.

Para mandar o aviso para outro e-mail, preencha a linha `var EMAIL_AVISO = "";` no início do script, salve e execute `ativarAvisoPorEmail` de novo.

### Se perder os códigos
Execute a função **mostrarConfiguracao**. Ela mostra o bloco de novo no Registro de execução.

---

## Caminho B: criação manual (sem script)

Use este caminho só se não quiser usar o script. Ele dá mais trabalho, porque é preciso descobrir o código de cada pergunta.

### Etapa 1. Criar o formulário
1. Acesse **forms.google.com** e crie um **formulário em branco**.
2. Título: `Cadastro de interessados | Stefanos Rojas`.
3. Em **Configurações > Respostas**, deixe **desativado** "Coletar endereços de e-mail" e, se existir, "Restringir a usuários" do seu domínio.
4. Crie as 24 perguntas abaixo, **todas do tipo "Resposta curta"** e **nenhuma obrigatória** (o site já faz a validação):

| Chave no site | Título da pergunta |
|---|---|
| segmento | Segmento de interesse |
| tipoCliente | Tipo de cliente (pessoa física ou empresa) |
| nome | Nome completo |
| whatsapp | WhatsApp |
| email | E-mail |
| cidade | Cidade |
| uf | Estado (UF) |
| melhorHorario | Melhor horário para contato |
| solarImovel | Energia solar: local da instalação |
| solarConta | Energia solar: valor médio da conta de luz |
| solarDistribuidora | Energia solar: distribuidora de energia |
| solarTelhado | Energia solar: tipo de telhado ou local |
| solarFinanciamento | Energia solar: forma de pagamento de interesse |
| veiculoTipo | Proteção veicular: tipo de veículo |
| veiculoModelo | Proteção veicular: marca e modelo |
| veiculoAno | Proteção veicular: ano do modelo |
| veiculoUso | Proteção veicular: uso principal |
| veiculoPlaca | Proteção veicular: placa |
| resImovel | Proteção residencial: tipo de imóvel |
| resSituacao | Proteção residencial: imóvel próprio ou alugado |
| resCep | Proteção residencial: CEP do imóvel |
| observacoes | Observações do cliente |
| consentimento | Autorização de contato (LGPD) |
| origem | Origem do cadastro (página e campanha) |

5. Na aba **Respostas**, clique em **Vincular ao Planilhas** e crie uma planilha nova.
6. Clique em **Publicar** (canto superior direito) e confirme que qualquer pessoa com o link pode responder.

### Etapa 2. Descobrir os códigos das perguntas
1. No formulário, clique nos **três pontinhos** (canto superior direito) e em **Gerar link pré-preenchido** (ou "Obter link pré-preenchido").
2. Em cada pergunta, digite a própria chave da tabela (exemplo: na pergunta "Nome completo" digite `nome`).
3. Clique em **Gerar link** e depois em **Copiar link**.
4. Cole o link em um bloco de notas. Ele terá trechos assim: `entry.123456789=nome`. O número antes de `=nome` é o código da pergunta "nome".
5. O endereço `actionUrl` é o início do link trocando `viewform` por `formResponse`. Exemplo:
   `https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform?...` vira `https://docs.google.com/forms/d/e/1FAIpQLSc.../formResponse`.

### Etapa 3. Preencher o `js/google-form.js`
Apague o conteúdo do arquivo e escreva no formato do exemplo da Etapa 4 do Caminho A, com o seu `actionUrl` e uma linha para cada chave da tabela, por exemplo `nome: "entry.123456789",` (a última linha da lista fica sem vírgula). Salve o arquivo.

---

## Como testar
1. Abra o site (ou o `index.html` no computador) e faça um cadastro de teste com seu próprio nome.
2. Confira se ele aparece em uma nova linha da planilha em até 1 minuto.
3. O aviso amarelo "Formulário em modo de teste" some quando o `actionUrl` está preenchido.

**Se o cadastro não aparecer na planilha:**
- Confira se o formulário está **publicado** e aceitando respostas (aba Respostas, chave "Aceitando respostas" ligada).
- Confira se não está marcada a opção que exige login ou restringe ao seu domínio.
- Confira se nenhuma pergunta foi marcada como **obrigatória**.
- Confira se o `actionUrl` termina em `/formResponse` e se os códigos `entry.` foram copiados sem espaços.

## Dica de operação
Na planilha, adicione colunas à direita como **Status** (Novo, Em contato, Proposta enviada, Fechado, Perdido), **Data do primeiro contato** e **Observações do atendimento**. Assim a própria planilha vira um controle simples de funil, sem custo. Não mexa nas colunas criadas pelo formulário.
