-- Este script SQL cria a tabela 'leads' com todas as colunas detalhadas
-- e configurações para um sistema de gerenciamento de leads.
-- Ele inclui tipos de dados, restrições NOT NULL, valores padrão,
-- índices para otimização de consultas e configurações de Row Level Security (RLS).

-- Habilitar a extensão uuid-ossp para gerar UUIDs (se ainda não estiver habilitada)
-- UUIDs são ideais para IDs primários distribuídos e únicos.
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Criação da tabela 'leads'
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(), -- ID único para cada lead, gerado automaticamente
    
    -- Informações básicas do lead
    nome_empresa TEXT NOT NULL, -- Nome da empresa do lead (obrigatório)
    produto_marketing TEXT,     -- Produto de marketing que gerou o lead
    nicho TEXT NOT NULL,        -- Nicho de mercado da empresa (obrigatório)
    data_hora_compra TIMESTAMP WITH TIME ZONE, -- Data e hora da compra do lead (com fuso horário)
    horario_compra TEXT,        -- Horário específico da compra (formato TEXT, ex: "14:30")
    valor_pago_lead NUMERIC(10, 2), -- Valor pago para adquirir este lead (até 10 dígitos, 2 decimais)
    tipo_lead TEXT,             -- Tipo ou origem do lead (ex: "leadbroker", "orgânico")
    faturamento TEXT,           -- Faixa de faturamento da empresa (ex: "De 401 mil à 1 milhão")
    canal TEXT,                 -- Canal de aquisição do lead (ex: "Facebook Ads", "Indicação")
    nivel_urgencia TEXT,        -- Nível de urgência do lead (ex: "BAIXA", "MÉDIA", "ALTA")
    regiao TEXT,                -- Região geográfica do lead
    cidade TEXT,                -- Cidade do lead
    cnpj TEXT,                  -- CNPJ da empresa (formato TEXT para flexibilidade)

    -- Informações de contato
    nome_contato TEXT NOT NULL, -- Nome da pessoa de contato (obrigatório)
    cargo_contato TEXT,         -- Cargo da pessoa de contato
    email TEXT NOT NULL,        -- Endereço de e-mail do contato (obrigatório)
    email_corporativo BOOLEAN,  -- Indica se o e-mail é corporativo (TRUE/FALSE)
    telefone TEXT,              -- Número de telefone do contato (formato TEXT para flexibilidade)

    -- Informações da equipe e processo de vendas
    sdr TEXT NOT NULL,          -- Nome do SDR (Sales Development Representative) responsável (obrigatório)
    closer TEXT,                -- Nome do Closer responsável
    arrematador TEXT,           -- Nome do arrematador (se aplicável)
    tipo_oferta TEXT,           -- Tipo de oferta apresentada (ex: "PLANO DE AÇÃO", "CONSULTORIA")
    produto TEXT,               -- Produto ou serviço de interesse do lead
    anuncios BOOLEAN,           -- Indica se o lead veio de anúncios (TRUE/FALSE)

    -- Status e acompanhamento do funil de vendas
    status TEXT NOT NULL DEFAULT 'BACKLOG', -- Status atual do lead (ex: "BACKLOG", "GANHO", "DROPADO")
    observacoes TEXT,           -- Observações gerais sobre o lead
    data_ultimo_contato TIMESTAMP WITH TIME ZONE, -- Data do último contato registrado (com fuso horário)
    motivo_perda_pv TEXT,       -- Motivo da perda do lead na etapa de Prova de Valor
    tem_comentario_lbf BOOLEAN DEFAULT FALSE, -- Indica se há comentário no LeadBroker Funil (TRUE/FALSE)

    -- Informações de qualificação adicionais
    investimento_trafego TEXT,  -- Investimento em tráfego para este lead (formato TEXT para flexibilidade)
    ticket_medio TEXT,          -- Ticket médio estimado (formato TEXT para flexibilidade)
    qtd_lojas TEXT,             -- Quantidade de lojas (formato TEXT para flexibilidade)
    qtd_vendedores TEXT,        -- Quantidade de vendedores (formato TEXT para flexibilidade)

    -- Marcos do processo de vendas
    conseguiu_contato BOOLEAN DEFAULT FALSE, -- Indica se o contato inicial foi estabelecido (TRUE/FALSE)
    reuniao_agendada BOOLEAN DEFAULT FALSE,  -- Indica se uma reunião foi agendada (TRUE/FALSE)
    reuniao_realizada BOOLEAN DEFAULT FALSE, -- Indica se a reunião foi realizada (TRUE/FALSE)

    -- Detalhes da proposta e venda
    valor_proposta NUMERIC(10, 2), -- Valor da proposta enviada
    valor_venda NUMERIC(10, 2),    -- Valor final da venda (se concretizada)
    data_venda DATE,               -- Data da concretização da venda (apenas data)
    data_fechamento DATE,          -- Data de fechamento do negócio (apenas data)
    fee NUMERIC(10, 2),            -- Valor do fee (taxa)
    escopo_fechado TEXT,           -- Descrição do escopo fechado
    fee_total NUMERIC(10, 2),      -- Valor total do fee
    venda_via_jasson_co BOOLEAN DEFAULT FALSE, -- Indica se a venda foi realizada via Jasson & Co (TRUE/FALSE)

    -- Informações de comissão
    comissao_sdr NUMERIC(10, 2),   -- Valor da comissão para o SDR
    comissao_closer NUMERIC(10, 2),-- Valor da comissão para o Closer
    status_comissao TEXT,          -- Status da comissão (ex: "PENDENTE", "PAGO", "ATRASADO")

    -- Metadados de auditoria
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(), -- Timestamp de criação do registro
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()  -- Timestamp da última atualização do registro
);

-- Adicionar índices para otimizar o desempenho das consultas mais frequentes
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_sdr ON leads (sdr);
CREATE INDEX IF NOT EXISTS idx_leads_closer ON leads (closer);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC); -- Para ordenação por data de criação
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads (email); -- Para buscas por email
CREATE INDEX IF NOT EXISTS idx_leads_nome_empresa ON leads (nome_empresa); -- Para buscas por nome da empresa

-- Função para atualizar automaticamente a coluna 'updated_at'
-- Esta função garante que o timestamp de 'updated_at' seja sempre atualizado
-- quando uma linha é modificada.
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para chamar a função 'update_updated_at_column' antes de cada atualização na tabela 'leads'
DROP TRIGGER IF EXISTS update_leads_updated_at ON leads; -- Garante que o trigger seja recriado se já existir
CREATE TRIGGER update_leads_updated_at
BEFORE UPDATE ON leads
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Habilitar Row Level Security (RLS) na tabela 'leads'
-- RLS é uma funcionalidade de segurança importante no Supabase para controlar o acesso aos dados.
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS (exemplo básico, ajuste conforme suas necessidades de segurança)
-- Estas políticas permitem acesso total para usuários autenticados.
-- Você pode refinar estas políticas para implementar regras de acesso mais granulares
-- (ex: um SDR só pode ver seus próprios leads).

-- Política para permitir que todos os usuários autenticados leiam todos os leads
DROP POLICY IF EXISTS "Enable read access for all users" ON leads;
CREATE POLICY "Enable read access for all users" ON leads
FOR SELECT USING (true);

-- Política para permitir que usuários autenticados insiram novos leads
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON leads;
CREATE POLICY "Enable insert for authenticated users" ON leads
FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Política para permitir que usuários autenticados atualizem leads
DROP POLICY IF EXISTS "Enable update for authenticated users" ON leads;
CREATE POLICY "Enable update for authenticated users" ON leads
FOR UPDATE USING (auth.role() = 'authenticated');

-- Política para permitir que usuários autenticados deletem leads
DROP POLICY IF EXISTS "Enable delete for authenticated users" ON leads;
CREATE POLICY "Enable delete for authenticated users" ON leads
FOR DELETE USING (auth.role() = 'authenticated');
