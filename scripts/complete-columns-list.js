// scripts/complete-columns-list.js
// Este script gera uma lista completa de todas as colunas da tabela 'leads'
// e as salva em um arquivo de texto para referência.

import { createClient } from "@supabase/supabase-js"
import { promises as fs } from 'fs';
import path from 'path';

async function generateCompleteColumnsList(tableName = 'leads') {
  console.log(`🔍 === GERANDO LISTA COMPLETA DE COLUNAS PARA A TABELA '${tableName}' ===`)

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
    const { data, error } = await supabase
      .from('information_schema.columns')
      .select('column_name, data_type, is_nullable, column_default')
      .eq('table_schema', 'public')
      .eq('table_name', tableName)
      .order('ordinal_position', { ascending: true });

    if (error) {
      console.error(`❌ Erro ao buscar colunas da tabela '${tableName}':`, error);
      return;
    }

    if (!data || data.length === 0) {
      console.log(`⚠️ Tabela '${tableName}' não encontrada ou não possui colunas no esquema 'public'.`);
      return;
    }

    let outputContent = `Lista Completa de Colunas para a Tabela '${tableName}':\n\n`;
    outputContent += "--------------------------------------------------------------------\n";
    outputContent += "Nome da Coluna       Tipo de Dado       Nulo?   Valor Padrão\n";
    outputContent += "--------------------------------------------------------------------\n";

    data.forEach(col => {
      const nullable = col.is_nullable === 'YES' ? 'Sim' : 'Não';
      const defaultValue = col.column_default ? col.column_default.replace(/\s+/g, ' ').trim() : 'N/A'; // Clean up default
      outputContent += `${col.column_name.padEnd(20)} ${col.data_type.padEnd(18)} ${nullable.padEnd(7)} ${defaultValue}\n`;
    });
    outputContent += "--------------------------------------------------------------------\n";

    const outputPath = path.join(process.cwd(), 'complete-columns-reference.txt');
    await fs.writeFile(outputPath, outputContent);

    console.log(`\n✅ Lista completa de colunas salva em: ${outputPath}`);
    console.log("💡 Este arquivo pode ser útil para referência rápida do esquema da sua tabela.");

  } catch (error) {
    console.error(`❌ Erro geral ao gerar lista de colunas:`, error);
  }
}

// Executar a geração da lista
generateCompleteColumnsList();
