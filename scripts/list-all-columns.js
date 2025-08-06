// scripts/list-all-columns.js
// Este script lista todas as colunas de uma tabela específica no Supabase,
// incluindo seus tipos de dados.

import { createClient } from "@supabase/supabase-js"

async function listAllColumns(tableName) {
  console.log(`🔍 === LISTANDO TODAS AS COLUNAS DA TABELA '${tableName}' NO SUPABASE ===`)

  // Configuração Supabase
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.error('Erro: NEXT_PUBLIC_SUPABASE_URL ou NEXT_PUBLIC_SUPABASE_ANON_KEY não estão configurados.');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey)
  console.log("✅ Conectado ao Supabase")

  try {
    // Consulta a view information_schema.columns para obter os nomes e tipos das colunas
    const { data, error } = await supabase
      .from('information_schema.columns')
      .select('column_name, data_type')
      .eq('table_schema', 'public') // Assumindo o esquema 'public'
      .eq('table_name', tableName)
      .order('ordinal_position', { ascending: true }); // Ordenar para ter a mesma ordem da tabela

    if (error) {
      console.error(`❌ Erro ao buscar colunas da tabela '${tableName}':`, error);
      return;
    }

    if (!data || data.length === 0) {
      console.log(`⚠️ Tabela '${tableName}' não encontrada ou não possui colunas no esquema 'public'.`);
      return;
    }

    console.log(`\n📋 === COLUNAS DA TABELA '${tableName}' ===`);
    console.log("--------------------------------------------------");
    console.log("Nome da Coluna       Tipo de Dado");
    console.log("--------------------------------------------------");
    data.forEach(col => {
      console.log(`${col.column_name.padEnd(20)} ${col.data_type}`);
    });
    console.log("--------------------------------------------------");

    console.log(`\n✅ Listagem de colunas da tabela '${tableName}' concluída.`);

  } catch (error) {
    console.error(`❌ Erro geral ao listar colunas da tabela '${tableName}':`, error);
  }
}

// Exemplo de uso:
// Para listar as colunas da tabela 'leads':
// listAllColumns('leads');

// Você pode chamar esta função com o nome da tabela que deseja listar as colunas.
