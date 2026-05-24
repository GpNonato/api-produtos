# API de Produtos — Node.js + SQL Server Express

**Aluno:** Gabriel Pedrosa do Carmo Nonato  
**RA:** 1522389  
**Curso:** Engenharia de Software  

---

## Sobre o projeto

API desenvolvida em **Node.js** com **Express** e persistência no **SQL Server Express**, que realiza operações de CRUD (Create, Read, Update, Delete) para cadastro de produtos. Acompanha um **frontend HTML/CSS/JS** em estilo Bullet Journal que consome a API via `fetch`, com páginas de catálogo (últimos 12 itens com imagem e preço) e detalhes (modal de edição + exclusão com confirmação).

### Tecnologias utilizadas

**Backend**
- Node.js + Express
- mssql (driver SQL Server)
- body-parser, cors, nodemon

**Frontend**
- HTML / CSS / JS vanilla (sem framework)
- JetBrains Mono (Google Fonts)
- `fetch()` para integração com a API

### Estrutura do projeto

```
api-produtos/
├── api.js                 # servidor e rotas
├── dbconfig.js            # configuração do banco
├── dboperations.js        # operações SQL
├── produto.js             # classe Produto
├── package.json
│
├── index.html             # catálogo (últimos 12 itens)
├── produto.html           # detalhes + editar + excluir
├── app.css                # estilos compartilhados
├── produtos-client.js     # cliente fetch + helpers
│
└── migrations/
    └── 001-imagem-constraints.sql   # coluna Imagem, UNIQUE(Codigo),
                                     # CHECKs e seed inicial de 12 itens
```

---

## Como executar

### Opção A — Docker Compose (recomendado)

Stack completo com SQL Server, backend Node e nginx (frontend) sobe com um comando:

```bash
docker compose up --build
```

Serviços orquestrados (`docker-compose.yml`):
- `db` — `mssql/server:2022-latest` na porta `1433` (volume `dbdata` persiste os dados)
- `db-init` — roda `000-create-table.sql` e `001-imagem-constraints.sql` uma vez, depois encerra
- `backend` — imagem Node 20 alpine, expõe `http://localhost:3000/api`
- `frontend` — nginx alpine, serve as páginas em `http://localhost:8080`

Para derrubar tudo (mantendo os dados): `docker compose down`. Para zerar o banco: `docker compose down -v`.

### Opção B — Execução local (sem Docker)

#### 1) Banco de dados

Rodar a migração uma vez (cria coluna `Imagem`, constraints e popula 12 produtos de exemplo se a tabela estiver vazia):

```powershell
sqlcmd -f 65001 -S "localhost,55482" -d ApiProdutos -U sa -P teste123 -i .\migrations\001-imagem-constraints.sql
```

A flag `-f 65001` força a leitura do arquivo em UTF-8 (preserva acentos). A migração é idempotente.

#### 2) Backend

```bash
npm install
npm start
```

API disponível em `http://localhost:3000/api`.

#### 3) Frontend

Abrir um servidor estático na raiz do projeto:

```bash
python -m http.server 8080
```

Catálogo em `http://localhost:8080/index.html`.

---

## Rotas da API

Todos os endpoints estão sob o prefixo `/api` e retornam JSON.

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/produtos` | Lista todos os produtos (ordenados por Nome) |
| `GET` | `/api/produtos/codigo/:codigo` | Busca um produto pelo Código |
| `GET` | `/api/produtos/categoria/:categoria` | Lista produtos de uma categoria |
| `POST` | `/api/produtos` | Cria um produto (body: Nome, Codigo, Preco, Descricao, Quantidade, Avaliacao, Categoria, Imagem) |
| `PUT` | `/api/produtos/:id` | Atualiza um produto pelo Id |
| `DELETE` | `/api/produtos/:id` | Remove um produto pelo Id |

---

## Campos do Produto

| Campo | Tipo SQL | Descrição |
|-------|----------|-----------|
| Id | int (PK, identity) | Gerado automaticamente |
| Nome | NVARCHAR(150) | Nome do produto |
| Codigo | NVARCHAR(50), **UNIQUE** | Código de negócio (auto-gerado no frontend) |
| Preco | DECIMAL(10,2) | Preço |
| Descricao | NVARCHAR(500) | Descrição |
| Quantidade | int, **CHECK ≥ 0** | Quantidade em estoque |
| Avaliacao | DECIMAL(3,2), **CHECK 0–5** | Nota de 0 a 5 |
| Categoria | NVARCHAR(100) | Categoria (string, não é entidade) |
| Imagem | NVARCHAR(500), nullable | URL pública da imagem |

---

## Frontend — funcionalidades

### Catálogo (`index.html`)
- Lista os 12 últimos produtos cadastrados (ordem decrescente de Id) com thumbnail + nome + preço, agrupados por categoria
- Filtro de ordenação: Últimos 12 / Mais recentes / Mais antigos / Maior–Menor preço / Nome A–Z e Z–A (persiste em `localStorage`)
- Toggle de visualização: **lista** (uma categoria por linha) ou **grade** (várias por linha, mesma estética)
- Botão `+`: modal de criação com `POST /produtos` — Código auto-gerado, Categoria como `<select>` com opção "+ Nova categoria…", avaliação por estrelas
- `⋯` em cada grupo: renomear (PUT em todos os produtos da categoria) ou excluir categoria inteira (DELETE em todos, com confirmação)
- Cabeçalho colapsável "Sobre" — estado salvo no `localStorage`

### Detalhes (`produto.html?codigo=...`)
- Mostra todas as informações persistidas (hero da imagem + Preço, Código, Categoria, Quantidade, Avaliação, Descrição)
- Botão **Editar**: modal `PUT /produtos/{id}` — Categoria via `<select>` com "+ Nova categoria…", Código bloqueado
- Botão **Excluir**: confirmação modal + `DELETE /produtos/{id}` e redireciona pro catálogo

### Atendimento à spec da disciplina

| Requisito | Status |
|---|:---:|
| Home: 12 últimos itens com imagem + preço | ✅ |
| Botão em cada item → página de detalhes | ✅ |
| Modal para criar produto dinamicamente | ✅ |
| Detalhes mostrando todas as infos do produto | ✅ |
| Modal de edição | ✅ |
| Excluir com confirmação | ✅ |
| Integração via `fetch()` | ✅ |
