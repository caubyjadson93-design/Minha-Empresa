# Protótipo do site

Site estático e responsivo, em português, feito com HTML, CSS e JavaScript puro. O projeto usa as 11 imagens já preparadas em `assets/fotos/` e o QR do Pix fornecido em `assets/qr_pix.jpg`.

## Estrutura

- `index.html`: conteúdo, menu inicial com links e descrições de cada área, cartão “Minha mãe” em “Conheça cada parte”, tutorial, produtos, história, seção Pix após “Obrigado 2026” com menu, chave copiável e ajuda, serviços, balanço de 2026 e contato.
- `styles.css`: layout responsivo, paleta vibrante e palavras-chave piscando.
- `script.js`: menu do celular, ano automático no rodapé, botão para copiar a chave Pix, cópia do link da página e abertura da descrição “empresa da minha mãe”.
- `assets/fotos/`: 11 imagens locais, sem dependências externas.
- `assets/qr_pix.jpg`: QR do Pix fornecido pelo usuário, exibido na seção Pix, depois de “Obrigado 2026” e antes de Contato.

## Nomes exibidos nos cards

Os arquivos de imagem foram mantidos com os nomes já existentes para preservar os pares. Os nomes visíveis foram corrigidos assim:

| Card exibido | Foto do produto | Foto no carro |
| --- | --- | --- |
| Carro novo | `bandeira-americana-produto.jpg` | `bandeira-americana-carro.jpg` |
| Melancia | `melancia-produto.jpg` | `melancia-carro.jpg` |
| Morango | `morango-produto.jpg` | `morango-carro.jpg` |
| Pinha | `camuflado-colorido-produto.jpg` | `camuflado-colorido-carro.jpg` |
| Malbak | `camuflado-cinza-produto.jpg` | `camuflado-cinza-carro.jpg` |

No celular, o produto e o carro de cada card ficam empilhados, sem misturar os pares.

## História e personalização

- Substitua **Minha Marca** pelo nome real da marca.
- A história está em primeira pessoa, com a fala de minha mãe e minha própria experiência, e não como um resumo genérico da família. Ela está apresentada como ainda viva.
- O texto inclui a FUNORTE, o negócio de R$ 200 mil recém-reformado destruído por um trator, a menção ao prefeito sem informar o nome e a perseguição nos estudos em Montes Claros, a fé de que Deus deu algo ainda melhor e a segunda empresa.
- A seção de serviços apresenta o aromatizante como o sinal inicial para divulgar sites e serviços digitais e atrair futuros clientes, sem garantia de contratação. Na parte “Depois da fase de vendas no sinal”, explica que as vendas do sinal são usadas para conseguir clientes para serviços virtuais.
- A seção **2026**, intitulada **Obrigado 2026**, registra mais de 500 vendas em um mês, R$ 8.000 em vendas, o investimento em equipamentos para o novo negócio e o agradecimento, com orações pelas pessoas que ajudam e compram na minha mão no sinal, para realizar os sonhos.
- Fatos familiares, processos, dívidas e acusações não foram verificados. Não apresente o relato como prova de acusações.
- Revise e valide a ilustração e a explicação do tutorial do fecho antes da publicação.
- Contatos atuais: WhatsApp `(38) 99900-5221` e e-mail `caubyjadson93@gmail.com`. O e-mail está identificado como chave Pix na seção Pix e pode ser copiado com o botão da página.
- Não inclua preços, depoimentos ou garantias sem confirmação.

## Cores e movimento

A paleta usa azul escuro (confiança), vermelho (emoção e atenção), amarelo (esperança e energia), verde (crescimento) e roxo (criatividade). As palavras-chave piscam em ciclo suave entre amarelo e vermelho. O CSS desativa a animação quando o dispositivo solicita `prefers-reduced-motion`.

## Como abrir localmente

Na pasta `site_mockup`, execute:

```bash
python -m http.server 8000 --bind 0.0.0.0
```

Depois acesse `http://localhost:8000`.

## Arquivos para publicação

Preserve os nomes reais dos arquivos ao enviar para o GitHub. O `index.html`, `styles.css`, `script.js` e `README.md` devem ficar na raiz do repositório. O arquivo `assets/qr_pix.jpg` também deve ser enviado para a pasta `assets/`. As 11 imagens devem permanecer em `assets/fotos/` com estes nomes:

- `bandeira-americana-produto.jpg`
- `bandeira-americana-carro.jpg`
- `melancia-produto.jpg`
- `melancia-carro.jpg`
- `morango-produto.jpg`
- `morango-carro.jpg`
- `camuflado-colorido-produto.jpg`
- `camuflado-colorido-carro.jpg`
- `camuflado-cinza-produto.jpg`
- `camuflado-cinza-carro.jpg`
- `tutorial-fecho.jpg`

## Publicação no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie o conteúdo desta pasta para a branch principal.
3. Em **Settings → Pages**, selecione **Deploy from a branch**.
4. Escolha a branch principal e a pasta `/ (root)`.
5. Salve e aguarde a publicação. Os caminhos das imagens são relativos, então funcionarão também em um site de projeto do GitHub Pages.
