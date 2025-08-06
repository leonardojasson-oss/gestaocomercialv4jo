// scripts/analyze-csv-headers.js
// Este script analisa o arquivo CSV e lista seus cabeçalhos.
// Útil para entender a estrutura do CSV antes de importar.

async function analyzeCsvHeaders() {
  console.log("🔍 === ANALISANDO CABEÇALHOS DO CSV ===")

  try {
    // 1. Buscar o arquivo CSV
    console.log("📥 Baixando arquivo CSV...")
    const response = await fetch(
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/leadbroker%20jasson%20-%20Pa%CC%81gina1-ImqX7957BpVPGXQZnM3XOH2skC3e0u.csv",
    )
    const csvText = await response.text()
    console.log("✅ Arquivo baixado com sucesso!")

    // 2. Extrair cabeçalhos
    const lines = csvText.split("\n").filter((line) => line.trim() !== "")
    if (lines.length === 0) {
      console.log("❌ O arquivo CSV está vazio.")
      return
    }

    const headers = lines[0].split(",").map((header) => header.trim().replace(/"/g, ""))

    console.log("\n📋 === CABEÇALHOS ENCONTRADOS NO CSV ===")
    headers.forEach((header, index) => {
      console.log(`${index + 1}. ${header}`)
    })

    console.log(`\nTotal de cabeçalhos: ${headers.length}`)
    console.log("\n💡 Use estes cabeçalhos para mapear os dados para as colunas do seu banco de dados.")
  } catch (error) {
    console.error("❌ Erro ao analisar cabeçalhos do CSV:", error)
  }
}

// Executar análise
analyzeCsvHeaders()
