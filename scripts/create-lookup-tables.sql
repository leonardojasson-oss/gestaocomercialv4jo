-- Este script cria tabelas de lookup para normalizar dados no sistema de leads.
-- Cada tabela terá um ID único (UUID) e um campo 'nome' para o valor.

-- Tabela para 'origem' do lead (ex: LeadBroker, Orgânico, Indicação)
CREATE TABLE IF NOT EXISTS origem (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT
);

-- Tabela para 'segmento' (nicho) do lead (ex: Varejo, Serviço, Indústria)
CREATE TABLE IF NOT EXISTS segmento (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT
);

-- Tabela para 'status' do lead (ex: BACKLOG, GANHO, DROPADO)
CREATE TABLE IF NOT EXISTS status (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT
);

-- Tabela para 'urgencia' (nível de urgência) do lead (ex: BAIXA, ALTA)
CREATE TABLE IF NOT EXISTS urgencia (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    nivel INTEGER -- Opcional: para ordenar por nível de urgência
);

-- Tabela para 'vendedor' (SDRs, Closers, Arrematadores)
CREATE TABLE IF NOT EXISTS vendedor (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    cargo TEXT, -- Ex: 'SDR', 'Closer', 'Arrematador'
    email TEXT UNIQUE
);

-- Tabela para 'produto' (produtos/serviços oferecidos)
CREATE TABLE IF NOT EXISTS produto (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT,
    tipo TEXT -- Ex: 'Marketing', 'Vendas', 'Consultoria'
);

-- Tabela para 'canal' de aquisição (ex: Instagram, Facebook, Google)
CREATE TABLE IF NOT EXISTS canal (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT
);

-- Tabela para 'regiao' geográfica
CREATE TABLE IF NOT EXISTS regiao (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE
);

-- Tabela para 'cidade' (pode ser relacionada a 'regiao' se necessário)
CREATE TABLE IF NOT EXISTS cidade (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    regiao_id UUID REFERENCES regiao(id) -- Exemplo de chave estrangeira
);

-- Tabela para 'tipo_oferta' (ex: PLANO DE AÇÃO, CONSULTORIA)
CREATE TABLE IF NOT EXISTS tipo_oferta (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT
);

-- Tabela para 'status_comissao' (ex: PENDENTE, PAGO, CANCELADO)
CREATE TABLE IF NOT EXISTS status_comissao (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT
);

-- Opcional: Inserir dados de exemplo nas tabelas de lookup
INSERT INTO origem (nome) VALUES ('LeadBroker'), ('Orgânico'), ('Indicação'), ('Facebook'), ('Google'), ('LinkedIn') ON CONFLICT (nome) DO NOTHING;
INSERT INTO segmento (nome) VALUES ('Varejo'), ('Serviço'), ('Indústria'), ('Assessoria'), ('Turismo'), ('E-commerce'), ('Estruturação Estratégica'), ('Outro') ON CONFLICT (nome) DO NOTHING;
INSERT INTO status (nome) VALUES ('BACKLOG'), ('TENTANDO CONTATO'), ('CONTATO AGENDADO'), ('QUALIFICANDO'), ('REUNIÃO AGENDADA'), ('REUNIÃO'), ('REUNIÃO REALIZADA'), ('DÚVIDAS E FECHAMENTO'), ('CONTRATO NA RUA'), ('GANHO'), ('FOLLOW UP'), ('NO-SHOW'), ('DROPADO'), ('FOLLOW INFINITO') ON CONFLICT (nome) DO NOTHING;
INSERT INTO urgencia (nome, nivel) VALUES ('BAIXA', 1), ('MÉDIA', 2), ('ALTA', 3), ('MUITO ALTA', 4) ON CONFLICT (nome) DO NOTHING;
INSERT INTO vendedor (nome, cargo) VALUES ('antonio', 'SDR'), ('gabrielli', 'SDR'), ('vanessa', 'SDR'), ('jasson', 'Closer'), ('alan', 'Arrematador'), ('william', 'Arrematador') ON CONFLICT (nome) DO NOTHING;
INSERT INTO produto (nome, tipo) VALUES ('LeadBroker', 'Marketing'), ('LeadBroker PRO', 'Marketing'), ('LeadBroker MAX', 'Marketing'), ('Consultoria', 'Serviço'), ('Mentoria', 'Serviço'), ('Curso', 'Produto') ON CONFLICT (nome) DO NOTHING;
INSERT INTO canal (nome) VALUES ('Instagram'), ('Facebook'), ('Google'), ('TikTok'), ('LinkedIn'), ('Outro') ON CONFLICT (nome) DO NOTHING;
INSERT INTO regiao (nome) VALUES ('Sudeste'), ('Sul'), ('Nordeste'), ('Centro-Oeste'), ('Norte') ON CONFLICT (nome) DO NOTHING;
INSERT INTO tipo_oferta (nome) VALUES ('PLANO DE AÇÃO'), ('CONSULTORIA'), ('MENTORIA'), ('CURSO'), ('OUTRO') ON CONFLICT (nome) DO NOTHING;
INSERT INTO status_comissao (nome) VALUES ('PENDENTE'), ('PAGO'), ('CANCELADO') ON CONFLICT (nome) DO NOTHING;
