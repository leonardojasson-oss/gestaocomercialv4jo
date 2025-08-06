-- Este script é para criar a tabela 'leads' manualmente em um banco de dados PostgreSQL.
-- Ele inclui todos os campos necessários para o gerenciamento de leads.

-- Habilitar a extensão uuid-ossp para gerar UUIDs (se ainda não estiver habilitada)
-- Esta extensão é comum no PostgreSQL para gerar IDs únicos.
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Criação da tabela 'leads'
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(), -- ID único para cada lead, gerado automaticamente
    
    -- Informações básicas do lead
    nome_empresa TEXT NOT NULL, -- Nome da empresa do lead (obrigatório)
    produto_marketing TEXT,     -- Produto de marketing que gerou o lead
    nicho TEXT NOT NULL,        -- Nicho de mercado da empresa (obrigatório)
    data_hora_compra TIMESTAMP WITH TIME ZONE, -- Data e hora da compra do lead
    horario_compra TEXT,        -- Horário específico da compra (se aplicável)
    valor_pago_lead NUMERIC(10, 2), -- Valor pago para adquirir este lead
    tipo_lead TEXT,             -- Tipo ou origem do lead (ex: "leadbroker", "orgânico")
    faturamento TEXT,           -- Faixa de faturamento da empresa
    canal TEXT,                 -- Canal de aquisição do lead (ex: "Facebook", "Google")
    nivel_urgencia TEXT,        -- Nível de urgência do lead (ex: "BAIXA", "ALTA")
    regiao TEXT,                -- Região geográfica do lead
    cidade TEXT,                -- Cidade do lead
    cnpj TEXT,                  -- CNPJ da empresa

    -- Informações de contato
    nome_contato TEXT NOT NULL, -- Nome da pessoa de contato (obrigatório)
    cargo_contato TEXT,         -- Cargo da pessoa de contato
    email TEXT NOT NULL,        -- Endereço de e-mail do contato (obrigatório)
    email_corporativo BOOLEAN,  -- Indica se o e-mail é corporativo
    telefone TEXT,              -- Número de telefone do contato

    -- Informações da equipe e processo de vendas
    sdr TEXT NOT NULL,          -- Nome do SDR (Sales Development Representative) responsável (obrigatório)
    closer TEXT,                -- Nome do Closer responsável
    arrematador TEXT,           -- Nome do arrematador (se aplicável)
    tipo_oferta TEXT,           -- Tipo de oferta apresentada (ex: "PLANO DE AÇÃO", "CONSULTORIA")
    produto TEXT,               -- Produto ou serviço de interesse do lead
    anuncios BOOLEAN,           -- Indica se o lead veio de anúncios

    -- Status e acompanhamento do funil de vendas
    status TEXT NOT NULL DEFAULT 'BACKLOG', -- Status atual do lead (ex: "BACKLOG", "GANHO")
    observacoes TEXT,           -- Observações gerais sobre o lead
    data_ultimo_contato TIMESTAMP WITH TIME ZONE, -- Data do último contato registrado
    motivo_perda_pv TEXT,       -- Motivo da perda do lead na etapa de Prova de Valor
    tem_comentario_lbf BOOLEAN DEFAULT FALSE, -- Indica se há comentário no LeadBroker Funil

    -- Informações de qualificação adicionais
    investimento_trafego TEXT,  -- Investimento em tráfego para este lead
    ticket_medio TEXT,          -- Ticket médio estimado
    qtd_lojas TEXT,             -- Quantidade de lojas (se aplicável)
    qtd_vendedores TEXT,        -- Quantidade de vendedores (se aplicável)

    -- Marcos do processo de vendas
    conseguiu_contato BOOLEAN DEFAULT FALSE, -- Indica se o contato inicial foi estabelecido
    reuniao_agendada BOOLEAN DEFAULT FALSE,  -- Indica se uma reunião foi agendada
    reuniao_realizada BOOLEAN DEFAULT FALSE, -- Indica se a reunião foi realizada

    -- Detalhes da proposta e venda
    valor_proposta NUMERIC(10, 2), -- Valor da proposta enviada
    valor_venda NUMERIC(10, 2),    -- Valor final da venda (se concretizada)
    data_venda DATE,               -- Data da concretização da venda
    data_fechamento DATE,          -- Data de fechamento do negócio
    fee NUMERIC(10, 2),            -- Valor do fee (taxa)
    escopo_fechado TEXT,           -- Descrição do escopo fechado
    fee_total NUMERIC(10, 2),      -- Valor total do fee
    venda_via_jasson_co BOOLEAN DEFAULT FALSE, -- Indica se a venda foi realizada via Jasson & Co

    -- Informações de comissão
    comissao_sdr NUMERIC(10, 2),   -- Valor da comissão para o SDR
    comissao_closer NUMERIC(10, 2),-- Valor da comissão para o Closer
    status_comissao TEXT,          -- Status da comissão (ex: "PENDENTE", "PAGO")

    -- Metadados de auditoria
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(), -- Timestamp de criação do registro
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()  -- Timestamp da última atualização do registro
);

-- Adicionar índices para otimizar o desempenho das consultas mais frequentes
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_sdr ON leads (sdr);
CREATE INDEX IF NOT EXISTS idx_leads_closer ON leads (closer);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads (email);
CREATE INDEX IF NOT EXISTS idx_leads_nome_empresa ON leads (nome_empresa);

-- Função para atualizar automaticamente a coluna 'updated_at'
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para chamar a função 'update_updated_at_column' antes de cada atualização na tabela 'leads'
DROP TRIGGER IF EXISTS update_leads_updated_at ON leads;
CREATE TRIGGER update_leads_updated_at
BEFORE UPDATE ON leads
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Habilitar Row Level Security (RLS) na tabela 'leads'
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS (exemplo básico, ajuste conforme suas necessidades de segurança)
-- Permite que todos os usuários autenticados leiam todos os leads
DROP POLICY IF EXISTS "Enable read access for all users" ON leads;
CREATE POLICY "Enable read access for all users" ON leads
FOR SELECT USING (true);

-- Permite que usuários autenticados insiram novos leads
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON leads;
CREATE POLICY "Enable insert for authenticated users" ON leads
FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Permite que usuários autenticados atualizem leads (ajuste a condição USING se precisar de granularidade)
DROP POLICY IF EXISTS "Enable update for authenticated users" ON leads;
CREATE POLICY "Enable update for authenticated users" ON leads
FOR UPDATE USING (auth.role() = 'authenticated');

-- Permite que usuários autenticados deletem leads (ajuste a condição USING se precisar de granularidade)
DROP POLICY IF EXISTS "Enable delete for authenticated users" ON leads;
CREATE POLICY "Enable delete for authenticated users" ON leads
FOR DELETE USING (auth.role() = 'authenticated');
