# PRD - RED Innovations: Corporate Maturity Assessment Engine
> **ID:** RED-CORP-002
> **Contexto:** Diagnóstico de Maturidade Analítica Corporativa (Modelo Iguatemi)
> **Escopo:** Avaliação Institucional (B2B)
> **Status:** Release 1.0 (MVP)

---

## 1. Visão Executiva & Propósito

Transformar a ferramenta de assessment em um **instrumento de diagnóstico executivo**. O respondente não age como indivíduo, mas como um **representante da organização**, avaliando processos, tecnologias e cultura corporativa.

O objetivo é qualificar leads B2B, identificando gaps estruturais (Tático vs. Estratégico) antes do início de um projeto de consultoria.

---

## 2. Arquitetura de Dados Determinísticos (The 4 Pillars Framework)

A estrutura de dados abandona os "Tipos de Personalidade" e adota os **4 Pilares de Maturidade Analítica** identificados no case de referência.

### 2.1. Dimensões de Avaliação (Taxonomia)

A avaliação é composta por 8 Dimensões Estratégicas agrupadas em 4 Pilares:

| Pilar Macro | Dimensão (ID) | Foco da Análise |
| :--- | :--- | :--- |
| **I. GOVERNANÇA** | **1. Arquitetura & Integridade** | Single Source of Truth, MDM, Catalogação. |
| **I. GOVERNANÇA** | **2. Gestão & Processos** | Políticas de acesso, LGPD, DQM (Qualidade). |
| **II. PESSOAS** | **3. Cultura Data-Driven** | Decisões baseadas em dados vs. intuição. |
| **II. PESSOAS** | **4. Capacitação & Literacy** | Treinamento, fluência em dados, papéis definidos. |
| **III. TECNOLOGIA** | **5. Infraestrutura & Stack** | Cloud, Data Lake, Performance, Escalabilidade. |
| **III. TECNOLOGIA** | **6. Ferramentas & Acesso** | Self-Service BI, Democratização, Usabilidade. |
| **IV. NEGÓCIOS** | **7. Aplicação Estratégica** | KPIs, OKRs, ROI de dados, Preditividade. |
| **IV. NEGÓCIOS** | **8. Inovação & Agilidade** | Testes A/B, IA/ML, Time-to-market. |

### 2.2. Matriz de Pontuação (Corporate Likert Scale)

As respostas devem ser mapeadas para níveis de maturidade organizacional:

*   **Nível 1 (Incipiente/Ad-hoc):** Processos manuais, dependência de heróis, dados em silos (Excel).
*   **Nível 3 (Competente/Gerenciado):** Processos definidos, BI departamental, alguma automação.
*   **Nível 5 (Otimizado/Visionário):** Governança corporativa, IA integrada, dados como ativo estratégico.

---

## 3. Lógica de Diagnóstico (Algorithm Specification)

### 3.1. Cálculo de Maturidade Global
*   **Média Ponderada:** Todos os pilares têm peso igual no MVP.
*   **Classificação Final:**
    *   `0% - 40%`: **Estágio Tático (Reativo)**. Foco: Construção de Fundações.
    *   `41% - 70%`: **Estágio Competente (Operacional)**. Foco: Escala e Governança.
    *   `71% - 100%`: **Estágio Visionário (Estratégico)**. Foco: Inovação e Preditividade.

### 3.2. Análise de Gaps (Gap Analysis)
O sistema deve identificar automaticamente:
1.  **Pilar Crítico:** O pilar com a menor pontuação média.
2.  **Quick Wins:** Ações de alto impacto baseadas nas dimensões com score < 40%.

---

## 4. Design System & User Experience

### 4.1. Tom de Voz (Tone of Voice)
*   **De:** "Você sente que..." (Pessoal/Psicológico)
*   **Para:** "A organização demonstra..." ou "Os processos atuais são..." (Institucional/Objetivo).
*   **Terminologia:** Substituir "Vício/Virtude" por "Risco/Oportunidade".

### 4.2. Interface de Resultados
*   **Radar Chart:** Plotagem dos 8 eixos dimensionais.
*   **Roadmap:** Substituição do texto descritivo por um "Plano de Ação Executivo" em 3 horizontes.

---

## 5. Requisitos Técnicos (Refatoração)

1.  **`types.ts`:** Renomear interfaces para refletir `AssessmentDimension` e `MaturityPillar`.
2.  **`data.ts`:** Implementar as 32 questões corporativas (4 por dimensão).
3.  **`Results.tsx`:** Remover lógica de "Asas" (Wings) e implementar lógica de "Pilar Dominante vs. Pilar Crítico".

---
**Documento Aprovado para Implementação - v2.0**
