#!/bin/bash

echo "Iniciando o processo de deploy..."

# Instalar dependências
echo "Instalando dependências..."
npm install --force || { echo "Falha ao instalar dependências."; exit 1; }
echo "Dependências instaladas."

# Rodar migrações ou scripts de setup (se houver)
# Exemplo: npm run db:migrate ou node scripts/setup-db.js
echo "Executando scripts de setup do banco de dados (se aplicável)..."
# Se você tiver scripts Node.js para interagir com o Supabase no deploy, adicione-os aqui.
# Ex: node scripts/create-leads-table-supabase.js
# Ex: node scripts/check-supabase-data.js
echo "Scripts de setup concluídos."

# Construir o projeto Next.js
echo "Construindo o projeto Next.js..."
npm run build || { echo "Falha na construção do projeto."; exit 1; }
echo "Projeto construído com sucesso."

echo "Deploy concluído!"
