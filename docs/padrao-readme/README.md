# Padrão de README — projetos pessoais

Este documento define a estrutura dos READMEs públicos de apresentação dos projetos de Augusto Westphal. O objetivo é manter a mesma identidade editorial, sem apagar a personalidade visual de cada produto.

Referências completas: [DevPulse](https://github.com/AugustoGitH/devpulse-app#readme) e [RaliRegra](https://github.com/AugustoGitH/raliregra-app#readme).

## 1. Ordem obrigatória

| Ordem | Bloco | Diretriz |
| --- | --- | --- |
| 1 | Banner | Logo e identidade visual oficial do produto; proporção 820 × 220, centralizado, link para a página do projeto. |
| 2 | Título | `# NomeDoProjeto`. |
| 3 | Apresentação | Um parágrafo curto explicando o produto, para quem serve e o problema resolvido. |
| 4 | Link | Página de apresentação, acesso ou download real, conforme o estágio do projeto. |
| 5 | Convite à estrela | Widget padrão do DevPulse, centralizado, largura 820. |
| 6 | Print principal | Captura real da interface mais representativa, com largura proporcional à aplicação. |
| 7 | O que você pode fazer | Lista de recursos reais, com nomes em negrito e explicação curta. |
| 8 | Em ação | Galeria de capturas reais com títulos, textos alternativos e dimensões proporcionais. |
| 9 | Sobre o projeto | Tecnologias, status real, público e observações relevantes. Indicar se a imagem é de prévia/demonstração. |

## 2. Identidade visual

### Banner do produto

- Preservar a logo, a tipografia e as cores do produto; extrair os ativos da própria aplicação ou página.
- Produzir uma arte de 1640 × 440 pixels (exibida a 820 × 220) ou SVG equivalente.
- Usar fundo opaco e borda com contraste suficiente em GitHub claro e escuro. Não depender da cor do tema do navegador.
- Adotar composição limpa: símbolo e nome em destaque, slogan curto, alinhamento central e respiro.
- Não distorcer, redesenhar ou inventar versões da marca sem aprovação.
- Arquivo padrão: `media/readme-banner.png`.

### Widget de convite à estrela (identidade universal)

Reutilizar o [SVG original do DevPulse](https://github.com/AugustoGitH/devpulse-app/blob/main/media/star-devpulse.svg). A identidade do widget é do autor, não do produto. **Não mudar paleta, retrato ASCII, animação, tipografia, tamanho ou composição.**

Alterar somente o nome do produto, o caminho do repositório no cabeçalho e o texto alternativo. Cores fixas: fundo `#0d1117`, moldura `#30363d`, barra `#161b22`, texto `#e6edf3`, destaque `#d97757`. Manter a preferência de movimento reduzido. Linkar ao repositório público correto, sem alterar o desenho.

### Capturas de tela

- Usar capturas reais da aplicação ou demonstrativos já publicados, sem inventar telas.
- Não expor dados pessoais, credenciais, código privado ou informações de clientes.
- Manter as proporções originais. Usar imagens grandes para interfaces web e larguras menores para aplicativos compactos.
- Guardar as mídias em `media/` e/ou `screenshots/` no repositório público, com nomes descritivos e textos alternativos acessíveis.
- Preservar as imagens usadas no Drive do projeto, na pasta de marketing.

## 3. Modelo reutilizável

```markdown
<p align="center">
  <a href="URL_DA_PAGINA"><img src="media/readme-banner.png" width="820" alt="Nome do projeto — slogan" /></a>
</p>

# NomeDoProjeto

Descrição direta do produto e do problema que ele resolve.

[Conheça a página de apresentação](URL_DA_PAGINA).

<p align="center">
  <a href="URL_DO_REPOSITORIO#start-of-content"><img src="media/star-projeto.svg" width="820" alt="Augusto Westphal convida você a dar uma estrela ao projeto no GitHub." /></a>
</p>

<img src="screenshots/principal.png" alt="Descrição da interface principal" width="820" />

## O que você pode fazer

- **Recurso.** Benefício e funcionamento real.

## Em ação

### Nome da funcionalidade

<img src="screenshots/funcionalidade.png" alt="Descrição da funcionalidade" width="820" />

## Sobre o projeto

Tecnologias, estágio de desenvolvimento e contexto das capturas.
```

## 4. Checklist de publicação

- [ ] Ordem dos blocos e títulos consistente com os exemplos.
- [ ] Banner legível nos temas claro e escuro.
- [ ] Widget de estrela mantém o estilo e as cores universais; nome e link corretos.
- [ ] Prints reais, legíveis, sem dados sensíveis.
- [ ] Links e caminhos de imagem verificados no GitHub.
- [ ] Status do produto fiel à versão disponível; nenhum recurso inexistente prometido.
- [ ] Apenas documentação e mídias autorizadas no repositório público; código privado preservado.
