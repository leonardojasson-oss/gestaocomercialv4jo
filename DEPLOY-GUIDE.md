# Guia de Deploy para Vercel

Este guia detalha os passos para fazer o deploy do seu aplicativo de gerenciamento de leads para a Vercel.

## Pré-requisitos

1.  **Conta Vercel:** Certifique-se de ter uma conta Vercel. Se não tiver, crie uma em [vercel.com](https://vercel.com/).
2.  **Projeto Supabase:** Você já deve ter um projeto Supabase configurado com a tabela `leads` e as políticas de RLS (Row Level Security) criadas.
3.  **Repositório Git:** Seu código deve estar em um repositório Git (GitHub, GitLab, Bitbucket).

## Passos para o Deploy

### 1. Conectar seu Repositório à Vercel

1.  **Faça login na Vercel:** Acesse [vercel.com/dashboard](https://vercel.com/dashboard) e faça login.
2.  **Importar Projeto:** Clique em "Add New..." -> "Project".
3.  **Conectar Git:** Selecione o provedor Git onde seu repositório está hospedado (GitHub, GitLab, Bitbucket) e autorize a Vercel.
4.  **Escolher Repositório:** Selecione o repositório do seu projeto `gerenciador-comercial-jasson`.
5.  **Configurar Projeto:**
    *   **Root Directory:** Se seu projeto Next.js não estiver na raiz do repositório (ex: está em uma subpasta), especifique o caminho aqui. Caso contrário, deixe em branco.
    *   **Framework Preset:** A Vercel geralmente detecta automaticamente o Next.js. Se não, selecione "Next.js".
    *   **Build and Output Settings:** As configurações padrão (`npm run build` para Build Command e `.next` para Output Directory) geralmente funcionam para Next.js.

### 2. Configurar Variáveis de Ambiente

Este é um passo **CRÍTICO** para que seu aplicativo se conecte ao Supabase.

1.  No painel de configuração do projeto na Vercel (antes de clicar em "Deploy"), vá para a seção **"Environment Variables"**.
2.  Adicione as seguintes variáveis:
    *   **`NEXT_PUBLIC_SUPABASE_URL`**:
        *   **Name:** `NEXT_PUBLIC_SUPABASE_URL`
        *   **Value:** A URL do seu projeto Supabase (encontrada em `Settings > API` no Supabase).
    *   **`NEXT_PUBLIC_SUPABASE_ANON_KEY`**:
        *   **Name:** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
        *   **Value:** A `anon public` `key` do seu projeto Supabase (encontrada em `Settings > API` no Supabase).

    **Importante:** Certifique-se de que o prefixo `NEXT_PUBLIC_` esteja correto, pois ele torna essas variáveis acessíveis no código do lado do cliente do Next.js.

### 3. Realizar o Deploy

1.  Após configurar as variáveis de ambiente, clique em **"Deploy"**.
2.  A Vercel irá clonar seu repositório, instalar as dependências, construir o projeto e implantá-lo. Você pode acompanhar o progresso no log de deploy.
3.  Uma vez que o deploy esteja completo, você receberá uma URL de deploy (ex: `https://seu-projeto.vercel.app`).

### 4. Pós-Deploy (Opcional)

*   **Domínio Personalizado:** Você pode configurar um domínio personalizado para seu aplicativo em `Settings > Domains` no painel da Vercel.
*   **Monitoramento:** A Vercel oferece ferramentas de monitoramento e logs para acompanhar o desempenho e depurar seu aplicativo.
*   **Atualizações Automáticas:** Por padrão, a Vercel fará um novo deploy automaticamente sempre que você fizer um push para o branch principal do seu repositório Git.

Se você encontrar algum problema, verifique os logs de build e runtime no painel da Vercel. Eles geralmente fornecem informações detalhadas sobre a causa de qualquer erro.
