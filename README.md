# Catálogo Harry Potter — React

## Descrição
Aplicação frontend em React que consome a PotterAPI e exibe um catálogo dos livros de Harry Potter. Desenvolvida para a atividade avaliativa **AV2 – Revisão 2** da disciplina de Coding.

## Funcionalidades
- Botão **Buscar Livros** que consulta a API (a lista não carrega sozinha).
- Listagem com apenas **título** e **ano de publicação**.
- Clique em um livro abre um **card de detalhes** (capa, título, ano, descrição e páginas).
- Botão **Voltar à lista** fecha o card sem nova busca.
- Mensagem "Buscando livros..." durante o carregamento.
- Mensagem de erro com botão **Tentar novamente**.
- Interface responsiva (computador e celular).

## Tecnologias utilizadas
React 18, JavaScript (JSX), Vite, CSS, Git e GitHub.

## API
- Repositório: https://github.com/fedeperin/potterapi
- Endpoint consumido: `https://potterapi-fedeperin.vercel.app/pt/books`

## Como instalar
Pré-requisitos: [Node.js](https://nodejs.org) 18 ou superior e Git.
```bash
git clone URL_DO_REPOSITORIO
cd NOME_DO_REPOSITORIO
npm install
```

## Como executar
```bash
npm run dev
```
Abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Estrutura
```
src/
  App.jsx               estado, busca na API e renderização condicional
  utils.js              extração do ano de releaseDate
  components/
    BookList.jsx        lista (título e ano)
    BookCard.jsx        card de detalhes
  styles.css
```

## Equipe
| Integrante | Papel | Contribuições |
|------------|-------|---------------|
| _Nome 1_ | Scrum Master | _Issues, acompanhamento, revisão de PRs_ |
| _Nome 2_ | Desenvolvedor | _Ex.: BookList e listagem_ |
| _Nome 3_ | Desenvolvedor | _Ex.: BookCard e busca na API_ |
| _Nome 4_ | Testador | _Ex.: testes T01–T05_ |
| _Nome 5_ | Testador | _Ex.: testes T06–T10_ |

## Processo de desenvolvimento com Git
- `main`: versão estável.
- Uma branch por tarefa (ex.: `feature/buscar-livros`, `feature/card-detalhes`, `fix/tratamento-erro`).
- Commits pequenos e descritivos.
- Integração via Pull Request, revisado por outro integrante.
- Tarefas registradas em Issues do GitHub, com responsável.

## Testes realizados
Preencher após executar de verdade (Passou / Falhou).

| Teste | Cenário | Resultado | Observações |
|-------|---------|-----------|-------------|
| T01 | Abrir a aplicação (botão exibido) | _ | |
| T02 | Clicar em Buscar Livros (lista exibida) | _ | |
| T03 | Item mostra só título e ano | _ | |
| T04 | Selecionar um livro (card aparece) | _ | |
| T05 | Card com título, ano, descrição e capa | _ | |
| T06 | Fechar card | _ | |
| T07 | Mensagem de carregamento | _ | |
| T08 | Falha da API (mensagem e tentar de novo) | _ | |
| T09 | Clicar novamente no botão | _ | |
| T10 | Tela estreita (celular) | _ | |

### Defeitos encontrados
| ID | Descrição | Passos | Esperado | Obtido | Status |
|----|-----------|--------|----------|--------|--------|
| | | | | | |

## Capturas de tela
_Adicionar imagens da listagem e do card em `docs/` e referenciar aqui._
