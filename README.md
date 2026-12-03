# VAZIO Streetwear – Documentação do site

Loja online fictícia de roupas streetwear, com as categorias Moletons, Camisetas e Calças. O site é feito com HTML, CSS e JavaScript puros, sem frameworks e sem banco de dados. Os produtos ficam no código, e o carrinho e as contas ficam salvos no navegador.

---

## 1. Estrutura de arquivos

```
vazio/
├── index.html → loja (cabeçalho, carrossel, categorias, catálogo, página de produto, sobre, carrinho)
├── login.html → página de login, cadastro e tela de sucesso
├── login.js → lógica do login e do cadastro
├── style.css → visual (cores, tipografia, layout, modo claro e escuro, acessibilidade)
├── script.js → lógica da loja (produtos, carrossel, filtros, carrinho, checkout, páginas de produto)
├── README.md → esta documentação
└── img/ → fotos das peças
```

Os arquivos devem ficar na mesma pasta, com a pasta `img/` ao lado deles. Para abrir o site, dê dois cliques em `index.html`. Não é preciso instalar nada nem usar servidor.

---

## 2. Passo a passo da construção

### Passo 1: Estrutura base
- `index.html` com as seções na ordem: cabeçalho fixo, carrossel de destaques, cartões de categoria, catálogo, página de produto e rodapé "Sobre".
- O carrinho fica em um painel lateral (`#drawer`), que abre sobre a página.

### Passo 2: Identidade visual
- Paleta: preto `#0a0a0a`, grafite `#1b1c1e`, branco gelo `#eef2f3`, cinza metálico `#9aa0a6` e verde ácido `#b6ff1f` como destaque.
- As cores ficam em variáveis CSS no início do `style.css`, dentro de `:root`.
- Tipografia: *Big Shoulders Stencil Display* para títulos e *Work Sans* para textos.

### Passo 3: Carrossel de destaques
- Mostra os produtos com `top` de 1 a 4.
- Troca de peça a cada 6 segundos. A troca para quando o mouse ou o foco está sobre o carrossel.
- Funciona com as setas, as bolinhas e as setas do teclado.
- Cada slide tem os botões "Adicionar ao carrinho" e "Ver detalhes".

### Passo 4: Catálogo com busca e filtros
- Busca por texto, que ignora acentos.
- Filtros por categoria, tamanho, cor e preço máximo, com ordenação por mais vendidos, menor preço, maior preço ou nome.
- Cada card permite escolher cor e tamanho antes de adicionar ao carrinho. Se o tamanho não for escolhido, o site avisa.

### Passo 5: Carrinho
- Os itens são salvos no `localStorage`, com a chave `vazio-cart-v2`.
- O cliente pode alterar a quantidade, remover itens e ver o subtotal.
- Uma barra mostra quanto falta para o frete grátis, acima de R$ 399.

### Passo 6: Páginas por categoria
- Os endereços `#moletons`, `#camisetas` e `#calcas` abrem uma página da categoria, com título grande, caminho de navegação e filtro próprio.
- Ao sair de uma categoria, o filtro volta para "Tudo", e o catálogo completo aparece.

### Passo 7: Modo claro e escuro
- O botão no cabeçalho alterna entre os dois temas.
- A escolha fica salva na chave `vazio-theme`.

### Passo 8: Imagens dos produtos
- A função `foto()` em `script.js` mostra a foto da cor escolhida.
- Se o produto não tiver foto para aquela cor, o site mostra um desenho em SVG no lugar.

### Passo 9: Checkout simulado
- O botão "Finalizar compra" abre um formulário com nome, e-mail, CEP, endereço e forma de pagamento (Pix ou cartão).
- Os campos são validados. O CEP precisa estar no formato 00000-000.
- Ao confirmar, o site mostra um número de referência e esvazia o carrinho. Nada é cobrado nem enviado.
- O frete de R$ 29,90, abaixo de R$ 399, é um valor de exemplo.

### Passo 10: Login e cadastro (`login.html` e `login.js`)
- Duas abas: "Entrar" e "Criar conta".
- No cadastro, o cliente informa nome, e-mail, senha (mínimo de 6 caracteres) e a confirmação. Um e-mail não pode ser cadastrado duas vezes.
- No login, o site mostra mensagens claras de erro.
- Depois de entrar, aparece a tela "Login realizado com sucesso", com os botões "Ir para a loja" e "Sair".
- Quando alguém está logado, o botão do cabeçalho da loja mostra "Olá, Nome".
- As contas ficam na chave `vazio-users`, com a senha convertida em SHA-256. A sessão fica em `vazio-session`.

### Passo 11: Página detalhada de cada produto
- Cada produto tem um endereço próprio, como `index.html#produto-1`. O número é o `id` do produto.
- A página abre ao clicar na foto ou no nome de um card, no botão "Ver detalhes" do carrossel ou em um produto relacionado.
- Mostra foto grande com zoom, miniaturas por cor, nome, preço, descrição, tamanhos, botão de compra, composição, modelagem, cuidados e origem.
- Também mostra a tabela de medidas e quatro produtos relacionados.
- **Zoom:** no computador, a imagem amplia e acompanha o mouse. No celular, toque para ampliar e arraste para ver os detalhes. O botão "Ampliar imagem" faz o mesmo pelo teclado.
- A cor e o tamanho escolhidos no catálogo continuam valendo na página do produto, e o contrário também.
- Se o endereço apontar para um produto inexistente, o site mostra "Produto não encontrado".

### Passo 12: Acessibilidade
- O botão "Aa Acessibilidade" no cabeçalho abre um painel com três opções.
- **Tamanho do texto:** cinco níveis, de 87,5% a 150%.
- **Alto contraste:** no modo escuro, fundo preto com texto branco e destaques amarelos. No modo claro, fundo branco com texto preto e destaques verde escuro.
- **Restaurar padrão:** volta ao tamanho de 100% e ao contraste normal.
- O painel fecha com o botão "✕" ou com a tecla Esc, e o foco volta para o botão que o abriu.
- As preferências ficam salvas na chave `vazio-a11y`.
- No celular, o painel aparece como uma caixa na parte de baixo da tela.
- Os tamanhos de texto usam `rem`, para que o aumento seja proporcional.

### Passo 13: Ajustes finais
- Metadados: descrição para buscadores e ícone do site.
- O carrossel não usa `aria-live`, para não anunciar a troca automática para leitores de tela.
- Contraste do texto principal no modo escuro: 17,6:1.

---

## 3. Como alterar o conteúdo

### Adicionar ou editar um produto
Os produtos ficam na lista `P`, no início do `script.js`:

```js
{id:1, n:"Moletom Asfalto", c:"Moletons", p:349,
 col:["Preto","Grafite","Oliva"],
 img:{Preto:"img/moletom_preto.png", Grafite:"img/moletom_cinza.png", Oliva:"img/moletom_verde.png"},
 sz:["P","M","G","GG"], top:1, d:"Descrição da peça.", t:"hoodie"}
```

| Campo | Função |
|---|---|
| `id` | Número único do produto. Também define o endereço da página (`#produto-ID`) |
| `n` | Nome |
| `c` | Categoria: `Moletons`, `Camisetas` ou `Calças` |
| `p` | Preço em reais |
| `col` | Cores disponíveis. Cada nome precisa existir em `COLORS` |
| `img` | Foto de cada cor, com o caminho dentro da pasta `img/` |
| `sz` | Tamanhos disponíveis |
| `top` | De 1 a 4, o produto aparece no carrossel e recebe a etiqueta "Mais vendido" |
| `d` | Descrição |
| `t` | Desenho de reserva: `hoodie`, `tee`, `pants` ou `zip` |

### Cores das peças
A lista `COLORS`, no início do `script.js`, define o nome e o código de cada cor. Para usar uma cor nova, adicione-a em `COLORS` e depois nos produtos.

### Cores do site
Edite as variáveis no início do `style.css`: em `:root` (modo escuro), em `:root[data-theme=light]` (modo claro) e em `:root[data-contrast=high]` (alto contraste).

### Frete
- Valor mínimo para frete grátis: constante `FREE`, no `script.js` (atualmente `399`).
- Valor do frete abaixo do mínimo: `29.9`, na função `renderCheckout`.

### Medidas e composição das páginas de produto
- Tabelas de medidas: objeto `MEDIDAS`, no `script.js`.
- Composição e modelagem: objeto `DETALHES`, no `script.js`.
- Todos os valores são de exemplo.

---

## 4. Dados salvos no navegador

| Chave | Conteúdo |
|---|---|
| `vazio-cart-v2` | Itens do carrinho |
| `vazio-filters-v2` | Filtros do catálogo |
| `vazio-theme` | Modo claro ou escuro |
| `vazio-a11y` | Tamanho do texto e alto contraste |
| `vazio-users` | Contas criadas na demonstração |
| `vazio-session` | Usuário logado |

Limpar os dados do navegador apaga tudo isso.

---

## 5. Pontos de atenção

- **Pasta `img/`:** não está neste pacote. Se uma foto não existir no caminho indicado, a imagem aparece quebrada. O desenho de reserva só aparece quando o produto não tem o campo `img` para aquela cor.
- **Camiseta Vácuo, cor Verde:** confira se o arquivo `basica_verde.jpeg` está no lugar indicado no campo `img`.
- **Simulações:** checkout, login e carrinho são demonstrações. Não use uma senha real.
- **Dados locais:** carrinho e contas ficam só no navegador de quem usa o site.

---

## 6. Limitações conhecidas

- Não há servidor, banco de dados nem área administrativa. Os produtos são editados no código.
- Não há controle de estoque. Todos os tamanhos aparecem como disponíveis.
- Não há pagamento real, envio de e-mail nem recuperação de senha.
- O login não é seguro para uso real: não há servidor, e o SHA-256 usado é simples, sem "sal".
- Nome, endereço, telefone, e-mail, medidas e composição são fictícios.

---

## 7. Como testar

1. Abra `index.html` em um navegador atualizado.
2. Teste o carrossel: setas, bolinhas e teclado.
3. Abra uma categoria pelo menu e depois volte ao início. Todos os produtos devem aparecer.
4. Abra uma peça: troque cor e tamanho, use o zoom e adicione ao carrinho.
5. No carrinho, altere a quantidade. Finalize a compra, deixe um campo vazio para ver o erro e depois preencha tudo.
6. Crie uma conta, entre e veja a tela "Login realizado com sucesso". Depois clique em "Sair".
7. Abra o painel de acessibilidade, aumente o texto, ative o alto contraste e recarregue a página.
8. Alterne entre o modo claro e o escuro.
9. Abra o site no celular.

10. ## Acesso ao site:
11. https://arodrigues23.github.io/Site_Loja/
