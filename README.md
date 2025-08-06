# Gerenciador Comercial Jasson & Co

Este é um aplicativo de gerenciamento de leads e vendas construído com Next.js e Supabase. Ele permite o controle de leads, acompanhamento de vendas, controle de comissões e visualização de dashboards analíticos.

## Funcionalidades

-   **Controle de Leads:** Adicione, edite e visualize leads com detalhes completos.
-   **Planilha Interativa:** Edite dados de leads diretamente em uma interface de planilha.
-   **Controle de Metas:** Acompanhe as metas de vendas e desempenho.
-   **Acompanhamento de Vendas:** Monitore o progresso das vendas.
-   **Controle de Comissões:** Gerencie as comissões de SDRs e Closers.
-   **Dashboard & Analytics:** Visualize métricas e análises importantes do funil de vendas.
-   **Preenchimento Automático:** Cole dados brutos de leads para preenchimento automático de formulários.
-   **Persistência de Dados:** Armazenamento de dados no Supabase (com fallback para LocalStorage).

## Tecnologias Utilizadas

-   **Next.js:** Framework React para aplicações full-stack.
-   **React:** Biblioteca JavaScript para construção de interfaces de usuário.
-   **Supabase:** Backend de código aberto para bancos de dados e autenticação.
-   **Tailwind CSS:** Framework CSS para estilização rápida e responsiva.
-   **shadcn/ui:** Componentes de UI reutilizáveis e acessíveis.
-   **Lucide React:** Biblioteca de ícones.
-   **date-fns:** Biblioteca para manipulação de datas.

## Configuração do Projeto

Para rodar este projeto localmente, siga os passos abaixo:

1.  **Clone o repositório:**
    \`\`\`bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd gerenciador-comercial-jasson
    \`\`\`

2.  **Instale as dependências:**
    \`\`\`bash
    npm install
    # ou
    yarn install
    \`\`\`

3.  **Configure o Supabase:**
    -   Crie um novo projeto no [Supabase](https://supabase.com/).
    -   No seu projeto Supabase, vá em `Settings > API` e copie sua `Project URL` e `anon public` `key`.
    -   Crie um arquivo `.env.local` na raiz do seu projeto e adicione as seguintes variáveis de ambiente:
