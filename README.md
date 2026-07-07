# API de Gestão Universitária - CRUD (PostgreSQL)

Este projeto consiste em uma API REST desenvolvida em Node.js com Fastify para operações de CRUD em entidades universitárias: Cursos, Estudantes, Usuários e Vínculos. A aplicação foi desenhada para a disciplina de Engenharia de Dados (UFS).

A persistência de dados é realizada exclusivamente utilizando o banco de dados relacional **PostgreSQL**.

---

## Arquitetura

A estrutura do projeto separa a definição de rotas e regras de negócio da implementação física do banco de dados.

```
src/
├── db/
│   ├── index.js             # Entrada do adaptador de banco de dados
│   ├── aux.js               # Utilitários de banco (ex: sincronização de sequências)
│   ├── postgres.js          # Inicializador do cliente Postgres
│   └── postgres-crud.js     # Implementação das operações genéricas de CRUD para PostgreSQL
├── routes/
│   ├── index.ts             # Registro e exportação das rotas
│   ├── curso.routes.ts      # Endpoints da entidade Curso
│   ├── estudante.routes.ts  # Endpoints da entidade Estudante
│   ├── usuario.routes.ts    # Endpoints da entidade Usuário
│   └── vinculo.routes.ts    # Endpoints da entidade Vínculo
└── index.js                 # Ponto de entrada (Bootstrap do Fastify)
```

### Abstração e Adaptadores

1. **Interface de CRUD**:
   O arquivo `src/db/index.js` carrega e exporta a implementação do PostgreSQL (`postgres-crud.js`), que expõe os métodos:
   - `criar(tabela, campos, valores)`
   - `buscar(tabela)`
   - `atualizar(id, tabela, campos, valores, campoId)`
   - `deletar(id, tabela, campoId)`

2. **Modelagem Relacional**:
   Todas as entidades (Curso, Estudante, Usuário e Vínculo) são armazenadas em tabelas próprias no PostgreSQL. A entidade Vínculo é tratada como registros isolados na tabela `universidade.vinculo`, associada a um estudante por chaves estrangeiras.

---

## Instalação e Configuração

### Pré-requisitos

- Node.js (versão 22.6.0 ou superior para leitura nativa de `.env` e carregamento de TypeScript)
- Docker e Docker Compose instalado (para inicialização rápida do banco de dados)
- Gerenciador de pacotes `pnpm` (ou `npm`)

### Passo a Passo

1. **Instalar Dependências**:

   ```bash
   pnpm install
   ```

   _(Caso não use pnpm, execute `npm install`)_

2. **Configurar Variáveis de Ambiente**:
   Copie o arquivo `.env.example` para `.env`:

   ```bash
   cp .env.example .env
   ```

   Abra o arquivo `.env` gerado e defina a variável `DATABASE_URL` para o PostgreSQL:
   ```env
   DATABASE_URL="postgres://aluno:aluno@localhost:5432/ed_db"
   ```

3. **Subir o Banco de Dados Local**:
   Caso não possua um servidor local do Postgres configurado, suba o serviço declarado no arquivo `docker-compose.yml`:

   ```bash
   docker compose up -d
   ```

   Isso disponibilizará o PostgreSQL na porta `5432`.

4. **Alimentação e Inicialização do Schema**:
   Antes de rodar a API, o banco de dados precisa estar devidamente alimentado com a estrutura e dados de teste. Para isso, utilize os arquivos presentes no diretório `schemas/`:
   Importe o dump SQL para dentro do container Docker com o comando:

   ```bash
   docker exec -i projeto-ed-postgres psql -U aluno -d ed_db < schemas/universidade-postgres-dump.sql
   ```

---

## Execução

Inicie o servidor de desenvolvimento da API:

```bash
pnpm dev
```

_(Caso não use pnpm, execute `npm run dev`)_

O servidor do Fastify será iniciado e escutará requisições na porta **3000** (`http://localhost:3000`).

---

## Manual de Uso (Endpoints da API)

Todas as rotas possuem o prefixo `/api`. A seguir estão descritas as principais ações e os payloads esperados para as requisições de criação e atualização.

### 1. Cursos (`/api/curso`)

Rotas para gerenciar cursos da universidade.

- **GET** `/api/curso` - Retorna a lista de todos os cursos.
- **POST** `/api/curso` - Registra um novo curso.
  - Exemplo de Payload:
    ```json
    {
      "nome": "Sistemas de Informação",
      "grau": "Bacharelado",
      "turno": "Noturno",
      "campus": "São Cristóvão",
      "nivel": "Graduação"
    }
    ```
- **PATCH** `/api/curso/:id` - Atualiza parcialmente um curso pelo ID (`idcurso`).
- **DELETE** `/api/curso/:id` - Remove um curso pelo ID (`idcurso`).

### 2. Estudantes (`/api/estudante`)

Rotas para gerenciar estudantes matriculados.

- **GET** `/api/estudante` - Retorna a lista de todos os estudantes.
- **POST** `/api/estudante` - Registra um novo estudante.
  - Exemplo de Payload:
    ```json
    {
      "mat_estudante": "2026000123",
      "cpf": 12345678901,
      "MC": 8.5,
      "ano_ingresso": 2026
    }
    ```
- **PATCH** `/api/estudante/:id` - Atualiza parcialmente um estudante pela matrícula (`mat_estudante`).
- **DELETE** `/api/estudante/:id` - Remove um estudante pela matrícula (`mat_estudante`).

### 3. Usuários (`/api/usuario`)

Rotas para gerenciar as credenciais e dados pessoais dos usuários do sistema.

- **GET** `/api/usuario` - Retorna a lista de todos os usuários.
- **POST** `/api/usuario` - Registra um novo usuário.
  - Exemplo de Payload:
    ```json
    {
      "cpf": 12345678901,
      "nome": "João Silva",
      "data_nascimento": "1998-05-15",
      "email": "joao.silva@exemplo.com",
      "telefone": "79999998888",
      "login": "joaosilva",
      "senha": "senha_segura"
    }
    ```
    _(Nota: `email` e `telefone` aceitam tanto uma string única quanto um array de strings)._
- **PATCH** `/api/usuario/:id` - Atualiza dados cadastrais de um usuário pelo CPF.
- **DELETE** `/api/usuario/:id` - Remove um usuário pelo CPF.

### 4. Vínculos (`/api/vinculo`)

Rotas para gerenciar o vínculo (matrícula ativa) de um estudante em um determinado curso.

- **GET** `/api/vinculo` - Retorna a lista de todos os vínculos ativos na universidade.
- **POST** `/api/vinculo` - Cria um vínculo para um estudante em um curso.
  - Exemplo de Payload:
    ```json
    {
      "mat_estudante": "2026000123",
      "curso": 1,
      "status": "Ativo"
    }
    ```
- **PATCH** `/api/vinculo/:id` - Atualiza o status ou dados do vínculo pelo ID (`idvinculo`).
- **DELETE** `/api/vinculo/:id` - Remove o vínculo pelo ID (`idvinculo`).
