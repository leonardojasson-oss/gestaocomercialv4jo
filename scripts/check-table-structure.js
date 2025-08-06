// scripts/check-table-structure.js
// Este script verifica a estrutura de uma tabela específica no Supabase.
// Útil para depuração e para garantir que o esquema do banco de dados está correto.

import { createClient } from "@supabase/supabase-js"

async function checkTableStructure(tableName) {
  console.log(`🔍 === VERIFICANDO ESTRUTURA DA TABELA '${tableName}' NO SUPABASE ===`)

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
    // Usar a view information_schema.columns para obter detalhes das colunas
    const { data, error } = await supabase
      .from('information_schema.columns')
      .select('column_name, data_type, is_nullable, column_default')
      .eq('table_schema', 'public') // Assumindo o esquema 'public'
      .eq('table_name', tableName)
      .order('ordinal_position', { ascending: true });

    if (error) {
      console.error(`❌ Erro ao buscar estrutura da tabela '${tableName}':`, error);
      return;
    }

    if (!data || data.length === 0) {
      console.log(`⚠️ Tabela '${tableName}' não encontrada ou não possui colunas no esquema 'public'.`);
      return;
    }

    console.log(`\n📋 === ESTRUTURA DA TABELA '${tableName}' ===`);
    console.log("--------------------------------------------------------------------");
    console.log("Nome da Coluna       Tipo de Dado       Nulo?   Valor Padrão");
    console.log("--------------------------------------------------------------------");
    data.forEach(col => {
      const nullable = col.is_nullable === 'YES' ? 'Sim' : 'Não';
      const defaultValue = col.column_default ? col.column_default.substring(0, 20) + '...' : 'N/A'; // Truncate long defaults
      console.log(
        `${col.column_name.padEnd(20)} ${col.data_type.padEnd(18)} ${nullable.padEnd(7)} ${defaultValue}`
      );
    });
    console.log("--------------------------------------------------------------------");

    console.log(`\n✅ Estrutura da tabela '${tableName}' verificada com sucesso.`);

  } catch (error) {
    console.error(`❌ Erro geral ao verificar estrutura da tabela '${tableName}':`, error);
  }
}

// Exemplo de uso:
// Para verificar a tabela 'leads':
// checkTableStructure('leads');

// Você pode chamar esta função com o nome da tabela que deseja verificar.
// Por exemplo, para verificar a tabela 'origem' após criá-la:
// checkTableStructure('origem');
