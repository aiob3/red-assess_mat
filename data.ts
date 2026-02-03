import { DimensionId, DimensionInfo, Question, RoadmapAction } from './types';

export const QUESTIONS: Question[] = [
  // --- PILAR: GOVERNANÇA ---
  // Dimensão 1: Arquitetura & Integridade
  { 
    id: 1, 
    text: "A organização possui uma 'Fonte Única da Verdade' (Single Source of Truth) claramente definida para os principais dados mestres (clientes, produtos).", 
    targetDimension: 1,
    evidencePrompt: "Quais domínios de dados (ex: Clientes, Produtos) já possuem uma fonte única definida?",
    evidencePlaceholder: "Ex: Apenas Clientes no CRM Salesforce..."
  },
  { id: 2, text: "A arquitetura de dados atual elimina a necessidade de intervenção manual constante da TI para extração de relatórios.", targetDimension: 1 },
  { 
    id: 3, 
    text: "Existe um Dicionário de Dados ou Catálogo atualizado e acessível às áreas de negócio.", 
    targetDimension: 1,
    evidencePrompt: "Qual ferramenta de Catálogo de Dados é utilizada atualmente?",
    evidencePlaceholder: "Ex: Alation, Azure Purview, Planilha Excel..."
  },
  { id: 4, text: "Os dados são integrados automaticamente entre os sistemas (ERP, CRM, E-commerce) sem uso excessivo de planilhas intermediárias.", targetDimension: 1 },
  
  // Dimensão 2: Gestão & Processos
  { id: 5, text: "Existem políticas formais de acesso e segurança da informação (LGPD) rigorosamente aplicadas.", targetDimension: 2 },
  { 
    id: 6, 
    text: "Há papéis definidos (Data Owners, Data Stewards) responsáveis pela qualidade dos dados em cada área.", 
    targetDimension: 2,
    evidencePrompt: "Quantos Data Stewards formalizados existem hoje na organização?",
    evidencePlaceholder: "Ex: Nenhum, 2 no Financeiro, 1 por área..."
  },
  { id: 7, text: "A empresa monitora ativamente a qualidade dos dados (KPIs de completude, consistência e atualização).", targetDimension: 2 },
  { id: 8, text: "Processos de gestão de mudança são seguidos antes de alterações em estruturas de dados críticas.", targetDimension: 2 },

  // --- PILAR: PESSOAS ---
  // Dimensão 3: Cultura Data-Driven
  { id: 9, text: "As decisões estratégicas da liderança são predominantemente baseadas em dados e evidências, não apenas em intuição.", targetDimension: 3 },
  { id: 10, text: "Erros baseados em hipóteses de dados são encarados como aprendizado, incentivando a experimentação.", targetDimension: 3 },
  { id: 11, text: "Existe transparência no compartilhamento de resultados (bons ou ruins) em todos os níveis hierárquicos.", targetDimension: 3 },
  { 
    id: 12, 
    text: "As reuniões de gestão utilizam dashboards em tempo real em vez de apresentações estáticas (PPT).", 
    targetDimension: 3,
    evidencePrompt: "Qual a frequência de atualização dos dados apresentados à diretoria?",
    evidencePlaceholder: "Ex: D-1 (Dia anterior), Tempo Real, Mensal..."
  },

  // Dimensão 4: Capacitação & Literacy
  { 
    id: 13, 
    text: "A organização investe regularmente em treinamento de ferramentas analíticas para os colaboradores.", 
    targetDimension: 4,
    evidencePrompt: "Qual foi o último treinamento de dados oferecido corporativamente?",
    evidencePlaceholder: "Ex: Workshop de Power BI em 2024..."
  },
  { id: 14, text: "As áreas de negócio possuem autonomia para criar suas próprias análises sem depender 100% da TI.", targetDimension: 4 },
  { id: 15, text: "Existe uma linguagem comum sobre dados (métricas e conceitos) compreendida por toda a empresa.", targetDimension: 4 },
  { id: 16, text: "Há programas de incentivo ou reconhecimento para colaboradores que inovam usando dados.", targetDimension: 4 },

  // --- PILAR: TECNOLOGIA ---
  // Dimensão 5: Infraestrutura & Stack
  { id: 17, text: "A infraestrutura atual suporta o crescimento do volume de dados sem degradação significativa de performance.", targetDimension: 5 },
  { 
    id: 18, 
    text: "Utilizamos tecnologias modernas de armazenamento (Data Lake/Lakehouse) adequadas para dados estruturados e não estruturados.", 
    targetDimension: 5,
    evidencePrompt: "Descreva brevemente sua stack de armazenamento atual (Cloud/On-prem).",
    evidencePlaceholder: "Ex: AWS S3 + Snowflake, Azure Synapse, SQL Server local..."
  },
  { 
    id: 19, 
    text: "Os processos de ETL/ELT (Carga de Dados) são automatizados, monitorados e rodam com estabilidade.", 
    targetDimension: 5,
    evidencePrompt: "Qual ferramenta principal de orquestração/ETL é utilizada?",
    evidencePlaceholder: "Ex: Airflow, Data Factory, SSIS, Scripts Python..."
  },
  { id: 20, text: "Existe um ambiente de 'Sandbox' seguro para cientistas de dados e analistas testarem modelos.", targetDimension: 5 },

  // Dimensão 6: Ferramentas & Acesso
  { 
    id: 21, 
    text: "As ferramentas de visualização (BI) permitem drill-down e exploração interativa dos dados.", 
    targetDimension: 6,
    evidencePrompt: "Qual a ferramenta oficial de BI da companhia?",
    evidencePlaceholder: "Ex: Power BI, Tableau, Looker, Qlik..."
  },
  { id: 22, text: "O acesso aos dados é democratizado: quem precisa da informação consegue acessá-la rapidamente.", targetDimension: 6 },
  { id: 23, text: "As ferramentas analíticas são integradas ao fluxo de trabalho diário (ex: CRM, ERP, Slack/Teams).", targetDimension: 6 },
  { id: 24, text: "A experiência do usuário (UX) nos dashboards é focada em usabilidade e clareza.", targetDimension: 6 },

  // --- PILAR: NEGÓCIOS ---
  // Dimensão 7: Aplicação Estratégica
  { 
    id: 25, 
    text: "Os KPIs monitorados estão diretamente alinhados aos objetivos estratégicos (OKRs) da companhia.", 
    targetDimension: 7,
    evidencePrompt: "Cite um KPI estratégico que hoje é monitorado automaticamente.",
    evidencePlaceholder: "Ex: CAC, LTV, Churn Rate, Margem por Produto..."
  },
  { id: 26, text: "Conseguimos medir o retorno sobre investimento (ROI) das iniciativas de dados.", targetDimension: 7 },
  { id: 27, text: "Os dados são utilizados para personalizar produtos/serviços e melhorar a experiência do cliente final.", targetDimension: 7 },
  { id: 28, text: "Identificamos novas oportunidades de receita ou eficiência operacional através da análise de dados.", targetDimension: 7 },

  // Dimensão 8: Inovação & Agilidade
  { 
    id: 29, 
    text: "Utilizamos análises preditivas (Forecast, Churn Prediction) para antecipar cenários futuros.", 
    targetDimension: 8,
    evidencePrompt: "Existe algum modelo de Machine Learning em produção? Se sim, qual?",
    evidencePlaceholder: "Ex: Não, ou Sim: Recomendação de Produtos..."
  },
  { id: 30, text: "A empresa realiza testes A/B sistemáticos para otimizar processos e campanhas.", targetDimension: 8 },
  { id: 31, text: "Estamos explorando ou utilizando Inteligência Artificial e Machine Learning em produção.", targetDimension: 8 },
  { id: 32, text: "O tempo entre a formulação de uma pergunta de negócio e a obtenção da resposta (Time-to-Insight) é curto.", targetDimension: 8 },
];

export const DIMENSION_INFO: Record<DimensionId, DimensionInfo> = {
  1: { 
    id: 1,
    pillar: 'GOVERNANÇA',
    name: "Arquitetura & Integridade", 
    focus: "Estrutura e Veracidade",
    risk: "Silos de Dados", 
    opportunity: "Single Source of Truth", 
    description: "Avalia a robustez da fundação técnica e a confiabilidade dos dados mestres.",
    lowMaturitySymptoms: ["Múltiplas versões da verdade em planilhas.", "Dependência manual para integração."],
    highMaturityActions: ["Implementação de MDM (Master Data Management).", "Arquitetura Data Mesh ou Lakehouse."],
    suggestedActions: [
      { id: "1-S", pillar: 'GOVERNANÇA', horizon: 'CURTO PRAZO', title: "Mapeamento de Fontes Críticas", description: "Identificar as 3 fontes de dados mais críticas e eliminar processos manuais de extração (Excel).", estimatedTime: "2 Semanas", impactedArea: "TI / Negócios" },
      { id: "1-M", pillar: 'GOVERNANÇA', horizon: 'MÉDIO PRAZO', title: "Data Lakehouse Centralizado", description: "Implementar um repositório centralizado para ingerir dados brutos de CRM e ERP automaticamente.", estimatedTime: "3-4 Meses", impactedArea: "Engenharia de Dados" },
      { id: "1-L", pillar: 'GOVERNANÇA', horizon: 'LONGO PRAZO', title: "Governança MDM Distribuída", description: "Estabelecer Governança de Dados Master (MDM) e arquitetura Data Mesh distribuída.", estimatedTime: "8+ Meses", impactedArea: "Corporativo" }
    ]
  },
  2: { 
    id: 2,
    pillar: 'GOVERNANÇA',
    name: "Gestão & Processos", 
    focus: "Controle e Qualidade",
    risk: "Vazamento/Inconsistência", 
    opportunity: "Conformidade & Confiança", 
    description: "Mede a maturidade das políticas de segurança, privacidade e qualidade de dados.",
    lowMaturitySymptoms: ["Acessos não controlados.", "LGPD não endereçada.", "Dados 'sujos' frequentes."],
    highMaturityActions: ["Data Stewards formalizados por área.", "Monitoramento automatizado de DQ."],
    suggestedActions: [
      { id: "2-S", pillar: 'GOVERNANÇA', horizon: 'CURTO PRAZO', title: "Auditoria de Acessos & LGPD", description: "Definir e publicar política de acesso a dados e realizar auditoria básica de conformidade LGPD.", estimatedTime: "3 Semanas", impactedArea: "Jurídico / Segurança" },
      { id: "2-M", pillar: 'GOVERNANÇA', horizon: 'MÉDIO PRAZO', title: "Data Stewards & Limpeza", description: "Nomear Data Stewards para os domínios de Cliente e Produto e iniciar rotina de saneamento de dados.", estimatedTime: "2 Meses", impactedArea: "Operações" },
      { id: "2-L", pillar: 'GOVERNANÇA', horizon: 'LONGO PRAZO', title: "Automação de Qualidade (DQM)", description: "Automatizar o monitoramento de Qualidade de Dados (DQ) com bloqueio de ingestão de dados fora do padrão.", estimatedTime: "6 Meses", impactedArea: "Governança" }
    ]
  },
  3: { 
    id: 3,
    pillar: 'PESSOAS',
    name: "Cultura Data-Driven", 
    focus: "Mindset Organizacional",
    risk: "Decisão por Intuição", 
    opportunity: "Agilidade na Decisão", 
    description: "Analisa o quanto os dados permeiam o comportamento e a tomada de decisão da liderança.",
    lowMaturitySymptoms: ["HiPPO (Highest Paid Person's Opinion) prevalece.", "Dashboards ignorados."],
    highMaturityActions: ["Rituais de gestão baseados em dados.", "Cultura de experimentação tolerante ao erro."],
    suggestedActions: [
      { id: "3-S", pillar: 'PESSOAS', horizon: 'CURTO PRAZO', title: "Abolição do PPT Gerencial", description: "Eliminar apresentações em PPT nas reuniões de diretoria, forçando o uso de dashboards ao vivo.", estimatedTime: "Imediato", impactedArea: "Diretoria" },
      { id: "3-M", pillar: 'PESSOAS', horizon: 'MÉDIO PRAZO', title: "Rituais de Data Review", description: "Implementar rituais mensais de revisão de métricas em todas as áreas de negócio.", estimatedTime: "1 Mês", impactedArea: "Gestão" },
      { id: "3-L", pillar: 'PESSOAS', horizon: 'LONGO PRAZO', title: "Metas e Bônus Baseados em Dados", description: "Vincular bônus executivo a metas baseadas em KPIs de dados e adoção de analytics.", estimatedTime: "Ciclo Anual", impactedArea: "RH / Estratégia" }
    ]
  },
  4: { 
    id: 4,
    pillar: 'PESSOAS',
    name: "Capacitação & Literacy", 
    focus: "Habilidades do Time",
    risk: "Dependência de Especialistas", 
    opportunity: "Autonomia Analítica", 
    description: "Avalia a fluência em dados dos colaboradores e os programas de desenvolvimento.",
    lowMaturitySymptoms: ["Solicitações básicas sobrecarregam a TI.", "Falta de entendimento de métricas."],
    highMaturityActions: ["Programas de Data Literacy corporativos.", "Comunidades de prática internas."],
    suggestedActions: [
      { id: "4-S", pillar: 'PESSOAS', horizon: 'CURTO PRAZO', title: "Workshop de Data Literacy", description: "Realizar workshop básico de ferramentas de BI e conceitos de dados para líderes funcionais.", estimatedTime: "1 Semana", impactedArea: "RH / T&D" },
      { id: "4-M", pillar: 'PESSOAS', horizon: 'MÉDIO PRAZO', title: "Programa Data Champions", description: "Identificar e treinar multiplicadores de conhecimento (Key Users) nas áreas de negócio.", estimatedTime: "3 Meses", impactedArea: "Todas as Áreas" },
      { id: "4-L", pillar: 'PESSOAS', horizon: 'LONGO PRAZO', title: "Universidade de Dados", description: "Estabelecer trilhas de aprendizado contínuo para alfabetização de dados em todos os níveis.", estimatedTime: "12 Meses", impactedArea: "Corporativo" }
    ]
  },
  5: { 
    id: 5,
    pillar: 'TECNOLOGIA',
    name: "Infraestrutura & Stack", 
    focus: "Performance e Escalabilidade",
    risk: "Obsolescência Técnica", 
    opportunity: "Escala Infinita", 
    description: "Mede a modernidade e capacidade da infraestrutura tecnológica de suportar o negócio.",
    lowMaturitySymptoms: ["Sistemas lentos ou que caem.", "Processos de carga manuais e frágeis."],
    highMaturityActions: ["Migração Cloud-Native.", "Esteiras de CI/CD para dados."],
    suggestedActions: [
      { id: "5-S", pillar: 'TECNOLOGIA', horizon: 'CURTO PRAZO', title: "Migração Lift & Shift", description: "Migrar cargas de dados críticas que rodam localmente para ambiente Cloud (S3/Blob).", estimatedTime: "1 Mês", impactedArea: "Infraestrutura" },
      { id: "5-M", pillar: 'TECNOLOGIA', horizon: 'MÉDIO PRAZO', title: "Orquestração de Pipelines", description: "Implementar Airflow/Data Factory para garantir estabilidade e monitoramento dos pipelines.", estimatedTime: "3 Meses", impactedArea: "Engenharia de Dados" },
      { id: "5-L", pillar: 'TECNOLOGIA', horizon: 'LONGO PRAZO', title: "Arquitetura Serverless", description: "Arquitetura Serverless completa com escalabilidade automática e CI/CD para pipelines.", estimatedTime: "9 Meses", impactedArea: "Arquitetura" }
    ]
  },
  6: { 
    id: 6,
    pillar: 'TECNOLOGIA',
    name: "Ferramentas & Acesso", 
    focus: "Usabilidade",
    risk: "Shadow IT", 
    opportunity: "Self-Service Real", 
    description: "Analisa as ferramentas entregues ao usuário final e a facilidade de acesso.",
    lowMaturitySymptoms: ["Uso excessivo de Excel como banco de dados.", "Ferramentas complexas subutilizadas."],
    highMaturityActions: ["Portal de Dados Centralizado.", "Ferramentas de exploração intuitivas."],
    suggestedActions: [
      { id: "6-S", pillar: 'TECNOLOGIA', horizon: 'CURTO PRAZO', title: "Auditoria de Shadow IT", description: "Mapear e consolidar planilhas críticas e licenças de ferramentas de BI dispersas.", estimatedTime: "2 Semanas", impactedArea: "TI / Finanças" },
      { id: "6-M", pillar: 'TECNOLOGIA', horizon: 'MÉDIO PRAZO', title: "Portal de Dados (Data Hub)", description: "Lançar Portal interno para busca e acesso facilitado a relatórios certificados e documentados.", estimatedTime: "4 Meses", impactedArea: "UX / Produtos" },
      { id: "6-L", pillar: 'TECNOLOGIA', horizon: 'LONGO PRAZO', title: "Analytics Conversacional (NLQ)", description: "Habilitar ferramentas de IA para que usuários façam perguntas aos dados em linguagem natural.", estimatedTime: "12 Meses", impactedArea: "Inovação" }
    ]
  },
  7: { 
    id: 7,
    pillar: 'NEGÓCIOS',
    name: "Aplicação Estratégica", 
    focus: "Alinhamento e ROI",
    risk: "Métricas de Vaidade", 
    opportunity: "Vantagem Competitiva", 
    description: "Verifica se os esforços de dados estão gerando valor tangível para o negócio.",
    lowMaturitySymptoms: ["Relatórios que ninguém lê.", "Falta de correlação com o resultado financeiro."],
    highMaturityActions: ["Atribuição de receita a produtos de dados.", "KPIs preditivos."],
    suggestedActions: [
      { id: "7-S", pillar: 'NEGÓCIOS', horizon: 'CURTO PRAZO', title: "Saneamento de KPIs", description: "Revisar árvore de KPIs da empresa e eliminar 'métricas de vaidade' dos relatórios executivos.", estimatedTime: "2 Semanas", impactedArea: "Estratégia" },
      { id: "7-M", pillar: 'NEGÓCIOS', horizon: 'MÉDIO PRAZO', title: "Modelo de Atribuição de ROI", description: "Definir metodologia para calcular ROI financeiro de cada projeto de dados entregue.", estimatedTime: "2 Meses", impactedArea: "Finanças" },
      { id: "7-L", pillar: 'NEGÓCIOS', horizon: 'LONGO PRAZO', title: "Monetização de Dados", description: "Criar linha de receita baseada em produtos de dados (Data Monetization) para clientes externos.", estimatedTime: "1 Ano+", impactedArea: "Novos Negócios" }
    ]
  },
  8: { 
    id: 8,
    pillar: 'NEGÓCIOS',
    name: "Inovação & Agilidade", 
    focus: "Futuro e Velocidade",
    risk: "Reatividade", 
    opportunity: "Prescrição", 
    description: "Mede a capacidade de antecipar cenários e inovar através de Analytics Avançado.",
    lowMaturitySymptoms: ["Análises apenas descritivas (o que aconteceu).", "Ciclos longos de desenvolvimento."],
    highMaturityActions: ["Uso produtivo de Machine Learning.", "Testes contínuos em tempo real."],
    suggestedActions: [
      { id: "8-S", pillar: 'NEGÓCIOS', horizon: 'CURTO PRAZO', title: "Piloto Preditivo Manual", description: "Rodar primeiro piloto de análise preditiva (ex: Churn ou Vendas) em modo manual (MVP).", estimatedTime: "1 Mês", impactedArea: "Comercial / Mkt" },
      { id: "8-M", pillar: 'NEGÓCIOS', horizon: 'MÉDIO PRAZO', title: "Automação MLOps", description: "Automatizar modelos de ML e integrar scores de propensão diretamente no CRM/ERP.", estimatedTime: "5 Meses", impactedArea: "Data Science" },
      { id: "8-L", pillar: 'NEGÓCIOS', horizon: 'LONGO PRAZO', title: "IA Generativa Corporativa", description: "Implementar IA Generativa segura para automação de processos de conhecimento e atendimento.", estimatedTime: "10 Meses", impactedArea: "Inovação" }
    ]
  },
};