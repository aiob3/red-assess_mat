# SSOT - Single Source of Truth (Fundacional)
> **Projeto:** ENEAGRAM-Longânimo.com -> RED Innovations Maturity Engine
> **Versão da Análise:** 2.0.0
> **Objetivo:** Desconstrução Semântica, Mapeamento Algorítmico e Especificação de Componentes.

---

## 1. Arquitetura de Design & UX (Design System Spec)

Esta seção define os padrões visuais e comportamentais imutáveis da aplicação, que devem ser mantidos ou evoluídos consistentemente.

### 1.1. Identidade Visual (Atomic Styles)
*   **Palette Core:**
    *   `Brand`: RED Innovations Red (`#ED1C24`) - Representa energia, urgência e liderança.
    *   **Backgrounds:** Deep Black (`#0C0D10`) e Dark Grey (`#252627`) - Foco executivo e sofisticação.
    *   **Feedback:** Orange (Risco/Gap), Blue (Operacional), Red (Dominante).
*   **Tipografia:** `Inter` (Sans-serif) para leitura técnica e `Yanone Kaffeesatz` para títulos e impacto executivo.
*   **Motion:** Transições de estado (`animate-fade-in-up`) para simular o progresso de uma consultoria real.

### 1.2. Padrões de Interação (Behavioral Patterns)
1.  **Split View Chunking:** Processamento de **blocos de 2 questões** por vez para manter o foco e permitir a inserção de campos de evidência/contexto sem poluição visual.
2.  **Escala Likert Corporativa:**
    *   `Valor 1`: Discordo (Inexistente/Incipiente)
    *   `Valor 3`: Neutro (Manual/Departamental)
    *   `Valor 5`: Concordo (Otimizado/Escalável)
3.  **Checkpoint de Homologação:** Interrupção intencional do fluxo para validação humana dos dados inferidos pelo sistema.

---

## 2. Engenharia Algorítmica (Logic Engine)

Análise de como os dados brutos se transformam em insights.

### 2.1. Matriz de Pontuação (Weight Mapping)
O sistema utiliza um acumulador baseado em **8 Dimensões Estratégicas**.

*   **Entrada:** 32 Indicadores totais.
*   **Distribuição:** 4 Questões por Dimensão.
*   **Score Máximo por Dimensão:** 20 pontos ($4 \times 5$).
*   **Maturidade Global:** Percentual do score total sobre o máximo possível (160 pontos).

### 2.2. Lógica de Determinação de Nível
1.  **Estágio Tático (0-40%):** Reativo, silos de dados, processos manuais.
2.  **Estágio Competente (41-70%):** Operacional, processos definidos, BI funcional.
3.  **Estágio Visionário (71-100%):** Estratégico, IA integrada, dados como ativo de inovação.

---

## 3. Desconstrução Semântica de Prompt (Prompt Decomposition)

Mapeamento dos arquétipos originais (Eneagrama) para vetores de comportamento corporativo.

#### Bloco 1: O Reformador (Tipo 1) -> **Dimensão 1 & 2 (Governança)**
*   *Foco:* Ordem, regras e ética.
*   *Tradução:* Integridade de dados, MDM e conformidade regulatória (LGPD).

#### Bloco 2: O Ajudante (Tipo 2) -> **Dimensão 4 (Capacitação)**
*   *Foco:* Apoio e suporte aos outros.
*   *Tradução:* Literacy de dados e suporte às áreas de negócio para autonomia analítica.

#### Bloco 3: O Realizador (Tipo 3) -> **Dimensão 7 (Aplicação Estratégica)**
*   *Foco:* Metas, imagem e eficiência.
*   *Tradução:* Alinhamento com OKRs, KPIs de performance e ROI de dados.

#### Bloco 4: O Individualista (Tipo 4) -> **Dimensão 6 (Ferramentas/UX)**
*   *Foco:* Autenticidade e estética.
*   *Tradução:* Usabilidade de dashboards, clareza visual e experiência do usuário final.

#### Bloco 5: O Investigador (Tipo 5) -> **Dimensão 5 (Infraestrutura)**
*   *Foco:* Conhecimento técnico e lógica.
*   *Tradução:* Stack tecnológica, Data Lakes e arquiteturas modernas (Lakehouse).

#### Bloco 6: O Leal (Tipo 6) -> **Dimensão 2 (Gestão de Risco)**
*   *Foco:* Segurança e previsão de riscos.
*   *Tradução:* Governança de acesso, segurança da informação e continuidade.

#### Bloco 7: O Entusiasta (Tipo 7) -> **Dimensão 8 (Inovação)**
*   *Foco:* Novidade e agilidade.
*   *Tradução:* Testes A/B, experimentação rápida e agilidade no time-to-insight.

#### Bloco 8: O Desafiador (Tipo 8) -> **Dimensão 3 (Cultura Data-Driven)**
*   *Foco:* Controle e decisão rápida.
*   *Tradução:* Liderança assertiva baseada em dados e quebra de intuição pura.

#### Bloco 9: O Pacificador (Tipo 9) -> **Dimensão 3 (Cultura/Consenso)**
*   *Foco:* Harmonia e integração.
*   *Tradução:* Democratização do acesso e colaboração entre TI e Negócios.

---

## 4. Estrutura de Dados (Data Schema Specification)

### 4.1. Objeto de Análise (Output Result)
```typescript
interface CalculatedResult {
  userProfile: UserProfile;
  globalScore: number;
  maturityLevel: string;
  dimensionScores: Record<number, number>;
  generatedRoadmap: RoadmapAction[];
}
```

---

## 5. Próximos Passos (Plano de Refatoração)
1.  **AI Integration:** Utilizar as evidências coletadas para gerar comentários executivos via LLM.
2.  **Benchmark Comparativo:** Incluir dados de mercado por setor (Financeiro, Varejo, etc).

---

## 6. Estratégia de Decomposição de Prompt & Recontextualização Semântica

A estratégia de 'Prompt Decomposition' consiste em isolar o **gatilho psicológico** de uma pergunta e transmutá-lo em um **indicador de processo organizacional**. Esta metodologia garante que a profundidade analítica do framework original (Eneagrama) seja preservada, mas aplicada a ativos institucionais.

### 6.1. Metodologia de Mapeamento (Passo-a-Passo)
1.  **Isolamento do Núcleo:** Identifica-se a motivação central do traço (ex: "Necessidade de Controle").
2.  **Abstração Corporativa:** Traduz-se a motivação para um equivalente de negócio (ex: "Controle" $\to$ "Governança/Arquitetura").
3.  **Contextualização de Evidência:** Cria-se uma pergunta de "prova real" que valide se o processo existe ou se é apenas uma percepção do respondente.

### 6.2. Exemplo de Recontextualização Semântica

**Pergunta Original (Eneagrama Tipo 1 - O Perfeccionista):**
> *"Eu me sinto impulsionado a corrigir as coisas quando vejo que elas não estão sendo feitas da maneira correta ou seguindo as regras."*
*   **Dimensão Psicológica:** Rigidez ética, correção, padrões elevados.

**Processo de Decomposição:**
1.  **Gatilho:** Inconformidade com o erro.
2.  **Alvo Corporativo:** Qualidade e Integridade dos Dados.
3.  **Mapeamento de Maturidade:** O "impulso de corrigir" torna-se a "existência de processos de saneamento automático".

**Questão Recontextualizada (RED Innovations - Dimensão 1):**
> *"A organização possui uma 'Fonte Única da Verdade' (Single Source of Truth) claramente definida para os principais dados mestres."*
*   **Pilar de Maturidade:** Governança (Arquitetura & Integridade).
*   **Evidência Requisitada:** "Quais domínios de dados já possuem uma fonte única definida?"
*   **Inferência:** Se o respondente não sabe citar os domínios, a organização está no Nível 1 (Incipiente), independentemente da sua vontade pessoal de ter dados corretos.

### 6.3. Tabela de Conversão de Vetores

| Traço Original | Vetor Corporativo | Meta-dado de Calibragem |
| :--- | :--- | :--- |
| Dificuldade em Delegar (T1/T8) | **Governança Centralizada** | Ferramentas de MDM/Catalogação |
| Busca por Aprovação (T2) | **Atendimento ao Cliente Interno** | SLA de entrega de relatórios |
| Medo do Fracasso (T3) | **Monitoramento de ROI** | Metodologia de cálculo de ganhos |
| Necessidade de Estimulação (T7) | **Cultura de Inovação/Lab** | Frequência de Testes A/B |
| Acúmulo de Informação (T5) | **Silos vs. Democratização** | Ferramenta de Self-Service BI |
