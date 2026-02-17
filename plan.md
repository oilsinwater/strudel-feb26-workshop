# llm #WORK-STRUDEL #plan

## Implementation Status

### ✅ COMPLETED (February 2025)

| Component | Status | Location |
|-----------|--------|----------|
| AI Chat Sidebar | ✅ Complete | `src/pages/search-data-repositories/-components/AIChatSidebar.tsx` |
| AI Summary Banner | ✅ Complete | `index.tsx` (Alert component) |
| Intelligent Result Cards | ✅ Complete | `src/pages/search-data-repositories/-components/AIEnhancedDataListCard.tsx` |
| Confidence Badges | ✅ Complete | `src/pages/search-data-repositories/-components/ConfidenceBadge.tsx` |
| Trust Indicators | ✅ Complete | `src/pages/search-data-repositories/-components/TrustIndicators.tsx` |
| Dataset Detail Modal | ✅ Complete | `src/pages/search-data-repositories/-components/DatasetDetailModal.tsx` |
| Comparison View | ✅ Complete | `src/pages/search-data-repositories/-components/ComparisonView.tsx` |
| Refinement Suggestions | ✅ Complete | `src/pages/search-data-repositories/-components/RefinementSuggestions.tsx` |
| Export Report | ✅ Complete | `src/pages/search-data-repositories/-components/ExportReport.tsx` |
| Citation Export | ✅ Complete | `src/pages/search-data-repositories/-components/CitationExport.tsx` |
| AI Search Types | ✅ Complete | `src/types/ai-search.types.ts` |
| Main Page Integration | ✅ Complete | `src/pages/search-data-repositories/index.tsx` |

### Features Implemented

1. **Conversational Search** - Natural language queries with AI chat interface
2. **AI Summaries** - Auto-generated summaries with confidence levels
3. **Smart Filters** - AI-suggested filters based on queries
4. **Dataset Comparison** - Side-by-side comparison with ratings
5. **Export Options** - CSV, JSON, PDF, and citation formats
6. **Trust Indicators** - Verified, peer-reviewed, government badges
7. **Related Searches** - AI-powered suggestions and pivots
8. **Citation Export** - APA, MLA, Chicago, BibTeX formats
9. **Floating Action Buttons** - Quick access to Compare and Export

## Project Overview

You're designing an AI-enhanced search experience for the STRUDEL Kit that helps researchers explore and evaluate scientific datasets. The core user need is to move beyond basic keywxord search to intelligently discover, compare, and assess data repositories for research fit.[](https://github.com/strudel-science/strudel-kit/issues/256)​

## Design Approach

## Core Interaction Model

The task flow should center on a **conversational search interface with progressive disclosure**. Rather than a traditional search box, users engage in a dialogue that refines understanding of their data needs while surfacing relevant results with contextual intelligence.[](https://survicate.com/blog/research-repository-tools/)

## Key User Goals

1. Express complex search intent in natural language (e.g., "climate datasets with API access collected after 2020")[](https://github.com/strudel-science/strudel-kit/issues/256)​

2. Receive AI-generated summaries highlighting queried attributes[](https://github.com/strudel-science/strudel-kit/issues/256)​

3. Get recommendations for best-match datasets with trust/rating factors[](https://github.com/strudel-science/strudel-kit/issues/256)​

4. Compare selected datasets side-by-side[](https://github.com/strudel-science/strudel-kit/issues/256)​

5. Export findings as reports[](https://github.com/strudel-science/strudel-kit/issues/256)​

## Proposed Task Flow (8-10 screens max)

## 1. **Entry Screen: Conversational Search Interface**

- Natural language input field with AI chat context[](https://survicate.com/blog/research-repository-tools/)​

- Example prompts showing capability (e.g., "Find genomics datasets with patient consent metadata")

- Quick filters visible but secondary to conversational input[](https://condens.io/blog/do-we-still-need-taxonomies/)​

## 2. **Query Refinement Screen**

- AI suggests clarifying questions based on initial query[](https://arxiv.org/html/2312.09947v1)​

- Smart chips/pills for refining parameters: data format, size, collection process, trust level[](https://github.com/strudel-science/strudel-kit/issues/256)​

- Show scope indicators (e.g., "Searching 247 repositories")[](https://survicate.com/blog/research-repository-tools/)​

## 3. **Results Overview with AI Summary**

- AI-generated summary of result set with key patterns[](https://metaror.org/?post_type=article&p=2142)

- Highlighted attributes matching query in result cards[](https://github.com/strudel-science/strudel-kit/issues/256)​

- "Best match" badge with AI reasoning[](https://metaror.org/?post_type=article&p=2142)

- Option to view as list or comparison grid

## 4. **Individual Dataset Detail View**

- Structured metadata with AI-extracted key facts[](https://arxiv.org/html/2312.09947v1)​

- Trust/quality indicators (provenance, licensing, format)[](https://arxiv.org/html/2312.09947v1)

- Related datasets suggested by AI[](https://atlan.com/ai-powered-data-catalog/)​

- Quick actions: Compare, Download, Access API

## 5. **Comparison View**

- Side-by-side table comparing 2-4 selected datasets[](https://github.com/strudel-science/strudel-kit/issues/256)​

- AI-highlighted differences in key dimensions[](https://github.com/strudel-science/strudel-kit/issues/256)​

- Rating controls for user feedback[](https://github.com/strudel-science/strudel-kit/issues/256)​

## 6. **Refinement Suggestions Modal**

- AI recommends additional filters or alternative queries[](https://atlan.com/ai-powered-data-catalog/)

- "You might also want to search for..." suggestions

- Option to pivot search focus (e.g., from "cancer genomics" to "proteomics")

## 7. **Export/Report Screen**

- Generate exportable comparison report[](https://github.com/strudel-science/strudel-kit/issues/256)​

- Include AI summary, dataset cards, and selection rationale

- Citation formatting options

## 8. **Chat History/Session Sidebar**

- Persistent chat thread showing query evolution[](https://survicate.com/blog/research-repository-tools/)​

- Ability to branch or return to previous search states

- Saved searches and comparisons

## Key Features to Design

## AI Chat Component

- Conversational interface that understands context across turns[](https://arxiv.org/html/2312.09947v1)

- Scoped to current view (single dataset vs. full repository search)[](https://survicate.com/blog/research-repository-tools/)​

- Provides traceable citations showing data sources[](https://survicate.com/blog/research-repository-tools/)​

- Handles hallucination gracefully (shows confidence levels)[](https://arxiv.org/html/2312.09947v1)​

## Intelligent Result Cards

- Dynamic highlighting of queried attributes[](https://github.com/strudel-science/strudel-kit/issues/256)​

- AI-generated summaries (1-2 sentences per dataset)[](https://www.stravito.com/resources/ai-ux-research)

- Visual trust/quality indicators[](https://github.com/strudel-science/strudel-kit/issues/256)​

- Quick comparison checkbox

## Adaptive Search Controls

- Traditional filters available but AI-suggested[](https://condens.io/blog/do-we-still-need-taxonomies/)

- Semantic search that understands research intent[](https://www.informatica.com/resources/articles/data-catalog-example-and-use-cases.html)

- Auto-completion with smart suggestions[](https://atlan.com/ai-powered-data-catalog/)​

## Rating & Feedback System

- Allow users to rate result relevance[](https://github.com/strudel-science/strudel-kit/issues/256)​

- Feed back into AI recommendations

- Show aggregate community ratings[](https://github.com/strudel-science/strudel-kit/issues/256)​

## Design Considerations

## Balance AI & Human Control

- Make AI suggestions transparent with "why" explanations[](https://metaror.org/?post_type=article&p=2142)

- Always allow manual filter override[](https://condens.io/blog/do-we-still-need-taxonomies/)​

- Show confidence levels for AI recommendations[](https://arxiv.org/html/2312.09947v1)​

## Handle Edge Cases

- Dataset not found: Suggest similar or related datasets[](https://arxiv.org/html/2312.09947v1)​

- Ambiguous query: Ask clarifying questions before results[](https://arxiv.org/html/2312.09947v1)​

- No API access available: Clearly indicate access methods

## Progressive Disclosure

- Start simple (chat input), reveal complexity as needed[](https://arxiv.org/html/2312.09947v1)​

- Don't overwhelm with all metadata upfront[](https://arxiv.org/html/2312.09947v1)​

- Layer detailed provenance info behind expandable sections

## Performance & Scope

- Indicate when AI is "thinking" vs. results ready[](https://survicate.com/blog/research-repository-tools/)​

- Show search scope (which repositories being searched)[](https://survicate.com/blog/research-repository-tools/)​

- Allow scoping to specific repository types or domains

## Next Steps for Mockups

1. **Sketch information architecture** showing screen relationships

2. **Design core chat interface** with example query/response pairs

3. **Create result card variations** showing different highlight patterns

4. **Mock comparison view** with 3 datasets side-by-side

5. **Design AI suggestion patterns** (pills, modals, inline suggestions)

6. **Specify interaction states** (loading, error, empty, success)

7. **Document component behavior** for handoff to developers

8. **Include accessibility notes** (ARIA labels, keyboard navigation)

This approach balances the power of conversational AI with structured data discovery patterns, creating an experience that guides researchers while respecting their expertise

====

## Information Architecture Sketches

### True IA Diagram: Hierarchical Structure

```mermaid
graph TD
    App[STRUDEL Kit Platform] --> |contains| Nav[Navigation Layer]
    Nav --> Search[Search Module]
    Nav --> Datasets[Datasets Module]
    Nav --> Comparisons[Comparisons Module]
    Nav --> Exports[Exports Module]
    Nav --> Session[Session/History]

    Search --> Entry[Entry Screen]
    Search --> Query[Query Refinement]
    Search --> Results[Results Overview]
    Search --> Detail[Dataset Detail]

    Query --> SmartFilters[Smart Filters Panel]
    Query --> Clarify[Clarifying Questions]

    Results --> AIGen[AI Summary]
    Results --> Cards[Result Cards Grid]
    Results --> Suggest[AI Suggestions Modal]

    Detail --> Metadata[Structured Metadata]
    Detail --> Trust[Trust Indicators]
    Detail --> Related[Related Datasets]
    Detail --> Actions[Quick Actions]

    Comparisons --> Compare[Compare View]
    Compare --> Diff[AI-Highlighted Differences]
    Compare --> Rate[Rating Controls]

    Exports --> Report[Report Generator]
    Report --> Cite[Citation Formatting]

    Session --> History[Chat History]
    Session --> Saved[Saved Searches]
    Session --> Branch[Branch/Return]
```

---

### Navigation Flow Diagram

```mermaid
flowchart LR
    subgraph "Entry Point"
        direction TB
        A[Welcome Screen] --> B[Example Prompts]
        B --> C[Quick Filters]
    end

    C --> Refine[Query Refinement]

    subgraph Refinement
        D[Smart Chips] --> E[Scope Indicator]
        E --> F[Clarifying Questions]
    end

    Refine --> Results[Results Overview]

    subgraph ResultsView
        G[AI Summary] --> H[Result Cards]
        H --> I[Best Match Badge]
        I --> J[View Toggle: List/Grid]
    end

    J --> K{Select Dataset?}

    K -->|Yes| Detail[Dataset Detail]
    K -->|No, Select Multiple| Compare[Comparison View]

    Detail --> L[Related Datasets]
    L --> M[AI Suggestions]

    Compare --> N[Differences Highlighted]
    N --> O[Rate Results]

    M --> P[Refinement Suggestions]
    P --> Refine

    O --> Q[Export Report]
    Q --> R[Citation Options]

    subgraph Global
        S[Session Sidebar] -.-> All
    end
```

---

### Content Taxonomy

```mermaid
graph TD
    ROOT[STRUDEL Search] --> DATA[Data]
    ROOT --> AI[AI Layer]
    ROOT --> USER[User Layer]

    DATA --> Datasets[Datasets]
    DATA --> Repos[Repositories]
    DATA --> Metadata[Metadata Schema]

    AI --> Chat[Conversational AI]
    AI --> Summary[AI Summaries]
    AI --> Suggest[Smart Suggestions]
    AI --> Match[Best Match Ranking]
    AI --> Trust[Trust Scoring]

    USER --> Search[Search History]
    USER --> Saved[Saved Items]
    USER --> Compare[Comparisons]
    USER --> Export[Exports/Reports]

    Datasets --> Climate[Climate]
    Datasets --> Genomics[Genomics]
    Datasets --> Marine[Marine/Satellite]
    Datasets --> Other[Other Domains]

    Search --> Recent[Recent Searches]
    Search --> Branches[Branched Searches]
```

---

### Version A: Linear Flow with Persistent Sidebar

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Search                                                            │
│  [Menu]                                                       [User / Help] │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┬─────────────────────────────────────────────────────────┐  │
│  │             │  Conversation Panel                                     │  │
│  │  FILTERS    │  ┌───────────────────────────────────────────────────┐  │  │
│  │             │  │ "Find climate datasets with API access after 2020" │  │  │
│  │  [Domain v] │  ├───────────────────────────────────────────────────┤  │  │
│  │  - Climate  │  │ AI: I found 47 datasets matching your criteria    │  │  │
│  │  - Genomics│  │ [Filter by: format, size, trust level →]           │  │  │
│  │  - etc.     │  └─────────────────────────────────────────────────────┘  │  │
│  │             │                                                         │  │
│  │  [Format v] │  RESULTS                                              │  │
│  │  - CSV      │  ┌─────┐ �─────┐ �─────┐ �─────┐                       │  │
│  │  - NetCDF   │  │Card │ │Card │ │Card │ │Card │                       │  │
│  │  - JSON     │  └─────┘ └─────┘ └─────┘ └─────┘                       │  │
│  │             │  ┌─────┐ �─────┐ �─────┐ �─────┐                       │  │
│  │  [Size v]   │  │Card │ │Card │ │Card │ │Card │                       │  │
│  │  - <1GB     │  └─────┘ └─────┘ └─────┘ └─────┘                       │  │
│  │  - 1-10GB   │                        [Load More]                      │  │
│  │  - >10GB    │                                                   │  │
│  └─────────────┴─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Characteristics:**

- Conversation panel as primary interaction (left or right sidebar)
- Results grid in main area
- Filters as a dedicated panel (can be collapsed)
- User flow: Chat → Refine → Browse → Compare (modal)

**Pros:**

- Focused conversation context always visible
- Natural query-refine-iterate cycle
- Filters feel like AI suggestions ("You might want to filter by...")
- Low cognitive load for new users

**Cons:**

- Less screen real estate for results grid
- Comparison requires modal overlay (can feel interruptive)
- Switching between chat and comparison views breaks flow

---

### Version B: Hub-and-Spoke with Toggle Navigation

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Search                                              [Chat ●]     │
│  [Menu]  Search / Datasets / Comparisons / Exports           [User / Help] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  MAIN CONTENT AREA (switches based on nav)                                  │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  SEARCH VIEW (default)                                              │   │
│  │  ┌─────────────────────────────────────────────────────────────┐   │   │
│  │  │  [ _____________ Search datasets... _____ ]  [Search]       │   │   │
│  │  ├─────────────────────────────────────────────────────────────┤   │   │
│  │  │  [All Results] [Saved] [Recent]                            │   │   │
│  │  ├─────────────────────────────────────────────────────────────┤   │   │
│  │  │  AI Summary: Found 47 datasets. Key patterns: marine data,  │   │   │
│  │  │  satellite imagery, and model outputs.                     │   │   │
│  │  ├─────────────────────────────────────────────────────────────┤   │   │
│  │  │  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐           │   │   │
│  │  │  │Card │ │Card │ │Card │ │Card │ │Card │ │Card │           │   │   │
│  │  │  │ ☑  │ │ ☑  │ │ ☑  │ │    │ │    │ │    │           │   │   │
│  │  │  └─────┘ └─────┘ └─────┘ └─────┘ └─────┘ └─────┘           │   │   │
│  │  └─────────────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  [Compare (3 selected)]                                     [Load More]     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Characteristics:**

- Top navigation bar with clear mode switching
- Main area shows one context at a time
- Chat/drawer toggles in from side
- Comparison view is a full dedicated screen

**Pros:**

- Maximum screen real estate for results grids
- Clear mental model: Search mode, Compare mode, Exports mode
- Better for power users who want focused views
- Comparison view can show more data points

**Cons:**

- Chat context gets lost when switching modes
- More navigation overhead (must explicitly toggle)
- Higher learning curve for understanding modes

---

### Version C: Split-Pane with Contextual Chat (Hybrid)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Search                                               [User / Help] │
├───────────────────────────┬─────────────────────────────────────────────────┤
│                           │                                                 │
│  RESULTS PANEL            │  CONTEXT PANEL (adaptive)                       │
│                           │                                                 │
│  [Filters: ○○○ ○○○ ]      │  ┌───────────────────────────────────────────┐   │
│                           │  │  SEARCH CONVERSATION                        │   │
│  ┌─────┐ ┌─────┐         │  │  ┌─────────────────────────────────────┐ │   │
│  │Card │ │Card │         │  │  │ "Find climate datasets..."          │ │   │
│  │ ☑  │ │ ☑  │         │  │  ├─────────────────────────────────────┤ │   │
│  └─────┘ └─────┘         │  │  │ Best Match: NOAA Climate Data        │ │   │
│  ┌─────┐ ┌─────┐         │  │  │   Reasoning: matches "climate",     │ │   │
│  │Card │ │Card │         │  │  │   "API access", "2020+"             │ │   │
│  │    │ │ ☑  │         │  │  ├─────────────────────────────────────┤ │   │
│  └─────┘ └─────┘         │  │  │ Suggestion: Filter by format?       │ │   │
│                           │  │  │   [CSV] [NetCDF] [GeoTIFF]           │ │   │
│  [Load More]             │  │  └─────────────────────────────────────┘ │   │
│                           │  ├───────────────────────────────────────────┤   │
│                           │  │  DATASET DETAIL (when card selected)      │   │
│                           │  │  ┌─────────────────────────────────────┐ │   │
│                           │  │  │ NOAA Climate Data Portal           │ │   │
│                           │  │  │ ★★★★★ (4.8) • 2.3TB • API ✓        │ │   │
│                           │  │  │ [Compare] [Download] [Access API]    │ │   │
│                           │  │  └─────────────────────────────────────┘ │   │
│                           │  └───────────────────────────────────────────┘   │
│                           │                                                 │
├───────────────────────────┴─────────────────────────────────────────────────┤
│  [Search] [Compare 3] [Export Report]                      [Session History] │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Characteristics:**

- Results panel (left, ~60%) vs. Context panel (right, ~40%)
- Context panel adapts: chat → detail → comparison
- Bottom bar for global actions
- Persistent session history

**Pros:**

- Maximum flexibility in one view
- Can see results AND chat context simultaneously
- Detail view appears alongside results
- Good balance of exploration and comparison

**Cons:**

- Narrower results panel may feel cramped
- Context panel behavior changes (needs clear affordances)
- More complex to implement and test

---

### Comparison Summary

| Aspect                    | A (Linear)      | B (Hub-Spoke)    | C (Split-Pane)   |
|---------------------------|------------------|------------------|------------------|
| **Primary metaphor**       | Conversation    | Navigation       | Split workspace  |
| **Best for**              | Exploratory     | Task-focused    | Power users      |
| **Learning curve**        | Low             | Medium          | Medium-High      |
| **Results visibility**    | Medium          | High            | High             |
| **Chat context**          | Always visible  | Toggle needed   | Always visible   |
| **Comparison workflow**   | Modal overlay   | Full view switch| Inline/panel     |
| **Screen real estate**    | Moderate        | Maximum         | Balanced         |
| **Mobile adaptation**     | Good (stacked)  | Poor (modes)    | Challenging      |

**Recommendation:** Start with **Version A** for initial implementation—it's the most intuitive for researchers and aligns with the conversational AI premise. Consider **Version C** as a v2 enhancement for power users.

====

## Core Chat Interface Design (Version A)

### Main Screen Layout

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │                                                          │  │
│  │  FILTERS           │  CONVERSATION PANEL                                     │  │
│  │                    │                                                         │  │
│  │  [Domain    ▼]     │  ┌─────────────────────────────────────────────────┐  │  │
│  │  ● Climate         │  │                                                 │  │  │
│  │  ○ Genomics        │  │  How can I help you find scientific data today?   │  │  │
│  │  ○ Marine          │  │                                                 │  │  │
│  │  ● All Domains     │  ├─────────────────────────────────────────────────┤  │  │
│  │                    │  │                                                 │  │  │
│  │  [Format     ▼]    │  │  Try asking:                                       │  │  │
│  │  □ CSV             │  │  "Climate datasets with API access after 2020"    │  │  │
│  │  □ NetCDF          │  │  "Genomics datasets with patient consent"        │  │  │
│  │  □ JSON            │  │  "Marine satellite data under 10GB"              │  │  │
│  │  ● All Formats     │  │                                                 │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │  [Size       ▼]    │                                                         │  │
│  │  ● Any size        │  ┌─────────────────────────────────────────────────┐  │  │
│  │  ○ <1GB            │  │  Type your query...                              │  │  │
│  │  ○ 1-10GB          │  │                                         [Send ▸] │  │  │
│  │  ○ >10GB           │  │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │                                                         │  │
│  │  [Trust     ▼]     │                                                         │  │
│  │  ● Any trust       │                                                         │  │
│  │  ○ Verified        │                                                         │  │
│  │  ○ Community       │                                                         │  │
│  │                    │                                                         │  │
│  │  ─────────────     │                                                         │  │
│  │  [Clear Filters]   │                                                         │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
│  ┌────────────────────────┐                                                      │
│  │  SESSION HISTORY       │                                                      │
│  │  ─────────────────     │                                                      │
│  │                        │                                                      │
│  │  ● Today              │                                                      │
│  │    climate API 2020    │                                                      │
│  │    marine datasets     │                                                      │
│  │                        │                                                      │
│  │  ○ Yesterday           │                                                      │
│  │    genomics search     │                                                      │
│  │                        │                                                      │
│  │  [Save Session]        │                                                      │
│  └────────────────────────┘                                                      │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Query Flow: Initial Query

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │  CONVERSATION PANEL                              ─ □ × │  │
│  │  FILTERS           │                                                         │  │
│  │                    │  ┌─────────────────────────────────────────────────┐  │  │
│  │  [Domain    ▼]     │  │  How can I help you find scientific data today?   │  │  │
│  │  ● Climate         │  │                                                 │  │  │
│  │  ● Marine          │  ├─────────────────────────────────────────────────┤  │  │
│  │  ● All Domains     │  │                                                 │  │  │
│  │                    │  │  user:                                         │  │  │
│  │  [Format     ▼]    │  │  "Find climate datasets with API access collected │  │  │
│  │  ● All Formats     │  │   after 2020, preferably from government sources"│  │  │
│  │                    │  │                                                 │  │  │
│  │  [Size       ▼]    │  ├─────────────────────────────────────────────────┤  │  │
│  │  ● Any size        │  │                                                 │  │  │
│  │                    │  │  ai (thinking...)                               │  │  │
│  │  [Trust     ▼]     │  │  ┌─ Analyzing query...                         │  │  │
│  │  ● Any trust       │  │  └─ Searching 247 repositories...             │  │  │
│  │                    │  │                                                 │  │  │
│  │  ─────────────     │  │  I found 23 datasets matching your criteria.   │  │  │
│  │  [Clear Filters]   │  │                                                 │  │  │
│  │                    │  │  Key patterns:                                  │  │  │
│  │                    │  │  • 12 NOAA/NASA government sources             │  │  │
│  │                    │  │  • 8 ocean/atmosphere studies                  │  │  │
│  │                    │  │  • 3 satellite imagery collections              │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  ├─────────────────────────────────────────────────┤  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  [Filter by: format ▼]  [Filter by: size ▼]    │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
│  Searching 247 repositories  │  23 results found                               │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Query Flow: Clarifying Questions

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │  CONVERSATION PANEL                              ─ □ × │  │
│  │  FILTERS           │                                                         │  │
│  │                    │  I found 23 datasets. To help narrow results:         │  │
│  │  [Domain    ▼]     │                                                         │  │
│  │  ● Climate         │  What type of climate data are you looking for?      │  │
│  │  ● Marine          │                                                         │  │
│  │  ● All Domains     │  [🌡️ Temperature & Atmosphere]                       │  │
│  │                    │  [🌊 Ocean & Sea Level]                               │  │
│  │  [Format     ▼]    │  [🧊 Ice & Polar]                                     │  │
│  │  ● All Formats     │  [🌍 General / Multiple]                             │  │  │
│  │                    │  [Or type a different category...]                     │  │
│  │  [Size       ▼]     │                                                         │  │
│  │  ● Any size        │                                                         │  │
│  │                    │  ┌─────────────────────────────────────────────────┐  │  │
│  │  [Trust     ▼]     │  │  Type your query...                              │  │  │
│  │  ● Any trust       │  │                                         [Send ▸] │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │  ─────────────     │                                                         │  │
│  │  [Clear Filters]   │                                                         │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
│  Searching 247 repositories  │  Clarifying...  [Skip & Show All Results]           │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Query Flow: Results with Smart Chips

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │  CONVERSATION PANEL                              ─ □ × │  │
│  │  FILTERS           │                                                         │  │
│  │                    │  Showing 12 datasets (filtered: Temperature &         │  │
│  │  [Domain    ▼]     │  Atmosphere, government sources, post-2020)           │  │
│  │  ● Climate         │                                                         │  │
│  │  ● Marine          │  ┌─────────────────────────────────────────────────┐  │  │
│  │  ● All Domains     │  │                                                 │  │  │
│  │                    │  │  ✓ Best Match: NOAA Global Surface Temperatures │  │  │
│  │  [Format     ▼]    │  │    ┌──────────────────────────────────────────┐  │  │  │
│  │  ● All Formats     │  │    │ ★★★★★ (4.9) • 45.2GB • API ✓ • Gov    │  │  │  │
│  │                    │  │    │ Global surface temperature data 1950-2024 │  │  │  │
│  │  [Size       ▼]    │  │    │ [Compare] [Access API]  [View Details]  │  │  │  │
│  │  ● Any size        │  │    └──────────────────────────────────────────┘  │  │  │
│  │  ○ <1GB            │  │                                                 │  │  │
│  │  ○ 1-10GB          │  │  ┌──────────────────────────────────────────┐  │  │  │
│  │  ○ >10GB           │  │    │ ★★★★☆ (4.6) • 12.8GB • API ✓ • Gov    │  │  │  │
│  │                    │  │    │ NASA GISS Surface Temperature Analysis │  │  │  │
│  │  [Trust     ▼]     │  │    │ [Compare] [Access API]  [View Details]  │  │  │  │
│  │  ● Any trust       │  │    └──────────────────────────────────────────┘  │  │  │
│  │  ○ Verified        │  │                                                 │  │  │
│  │  ○ Community       │  │  ┌──────────────────────────────────────────┐  │  │  │
│  │                    │  │    │ ★★★★☆ (4.5) • 8.1GB • CSV • Academic  │  │  │  │
│  │  ─────────────     │  │    │ HadCRUT5 Global Temperature Records     │  │  │  │
│  │  [Clear Filters]   │  │    │ [Compare] [Download]  [View Details]    │  │  │  │
│  │                    │  │    └──────────────────────────────────────────┘  │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  ├─────────────────────────────────────────────────┤  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  [Load More Results]                            │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
│  Searching 247 repositories  │  12 results found  [Grid View] [List View]          │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Query Flow: Refinement with AI Suggestions

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │  CONVERSATION PANEL                              ─ □ × │  │
│  │  FILTERS           │                                                         │  │
│  │                    │  Based on your search, you might also want to:         │  │
│  │  [Domain    ▼]     │                                                         │  │
│  │  ● Climate         │  ┌─────────────────────────────────────────────────┐  │  │
│  │  ● Marine          │  │  💡 Related searches:                            │  │  │
│  │  ● All Domains     │  │  "Historical climate projections"                 │  │  │
│  │                    │  │  "Sea surface temperature anomalies"              │  │  │
│  │  [Format     ▼]    │  │  "Climate model ensembles CMIP6"                 │  │  │
│  │  ● All Formats     │  │                                                 │  │  │
│  │                    │  │  ┌─────────────────────────────────────────────────┐│  │  │
│  │  [Size       ▼]    │  │  │  [Apply Filter: Verified Trust Score >4.0]   ││  │  │
│  │  ● Any size        │  │  │  [Apply Filter: API Access Required]          ││  │  │
│  │                    │  │  │  [Show Only: Post-2020 Data]                  ││  │  │
│  │  [Trust     ▼]     │  │  └─────────────────────────────────────────────────┘│  │  │
│  │  ● Any trust       │  │                                                 │  │  │
│  │                    │  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  ─────────────     │  │  │  "Show me datasets with anomaly detection     │  │  │
│  │  [Clear Filters]   │  │  │   methods already applied"                    │  │  │
│  │                    │  │  │                                         [→]   │  │  │
│  │                    │  │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │  │                                                         │  │
│  │                    │  ├─────────────────────────────────────────────────┐  │  │
│  │                    │  │  Showing 12 datasets  [Save Search]  [Export]  │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
│  Searching 247 repositories  │  12 results found  [Compare Selected (2)]           │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Dataset Detail View (Modal)

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │  CONVERSATION PANEL                              ─ □ × │  │
│  │  FILTERS           │                                                         │  │
│  │                    │  ┌─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐  │  │
│  │  [Domain    ▼]     │  │  DATASET DETAIL                                 │  │  │
│  │  ● Climate         │  │  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │  │  │
│  │  ● Marine          │  │                                                 │  │  │
│  │  ● All Domains     │  │  NOAA Global Surface Temperatures              │  │  │
│  │                    │  │  ┌─────────────────────────────────────────────┐  │  │  │
│  │  [Format     ▼]    │  │  │ ★★★★★ (4.9)  2,847 citations  Verified ✓  │  │  │  │
│  │  ● All Formats     │  │  └─────────────────────────────────────────────┘  │  │  │
│  │                    │  │                                                 │  │  │
│  │  [Size       ▼]    │  │  📊 Overview                                     │  │  │
│  │  ● Any size        │  │  Global surface temperature measurements from   │  │  │
│  │                    │  │  land-based weather stations, 1950-present.      │  │  │
│  │  [Trust     ▼]     │  │  Updated monthly. Government-verified quality. │  │  │
│  │  ● Any trust       │  │                                                 │  │  │
│  │                    │  │  📁 Format: NetCDF, CSV  │  📦 45.2 GB  │  📅 2024  │  │  │
│  │  ─────────────     │  │  🔗 API: https://api.noaa.gov/temperatures     │  │  │
│  │  [Clear Filters]   │  │                                                 │  │  │
│  │                    │  │  ┌─────────────────────────────────────────────┐  │  │  │
│  │                    │  │  │  [Compare]  [Access API]  [Download]       │  │  │  │
│  │                    │  │  └─────────────────────────────────────────────┘  │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  ▼ Provenance                                    │  │  │
│  │                    │  │    Source: NOAA National Climatic Data Center    │  │  │
│  │                    │  │    License: Public Domain (CC0)                   │  │  │
│  │                    │  │    Quality: Government-verified, peer-reviewed   │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  ▼ Related Datasets                              │  │  │
│  │                    │  │    • NASA GISS Surface Temperature (+89% match)   │  │  │
│  │                    │  │    • HadCRUT5 Global Temperature (+76% match)    │  │  │
│  │                    │  │    • ERA5 Reanalysis Data (+62% match)           │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  [Close]                                         │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Comparison View (Modal Overlay)

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  STRUDEL Kit Search                                                        [?] Help │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌────────────────────┬─────────────────────────────────────────────────────────┐  │
│  │                    │  CONVERSATION PANEL                              ─ □ × │  │
│  │  FILTERS           │                                                         │  │
│  │                    │  ┌─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐  │  │
│  │  [Domain    ▼]     │  │  COMPARING 3 DATASETS                            │  │  │
│  │  ● Climate         │  │  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │  │  │
│  │  ● Marine          │  │                                                 │  │  │
│  │  ● All Domains     │  │  ┌───────────────┬───────────────┬───────────────┐│  │
│  │                    │  │  │ NOAA Global   │ NASA GISS     │ HadCRUT5      ││  │
│  │  [Format     ▼]    │  │  │ Surface Temp  │ Surface Temp  │ Global Temp   ││  │
│  │  ● All Formats     │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │                    │  │  │ ★★★★★ (4.9)   │ ★★★★☆ (4.6)   │ ★★★★☆ (4.5)   ││  │
│  │  [Size       ▼]    │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │  ● Any size        │  │  │ 45.2 GB       │ 12.8 GB       │ 8.1 GB        ││  │
│  │                    │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │  [Trust     ▼]     │  │  │ NetCDF, CSV   │ NetCDF, ASCII │ CSV           ││  │
│  │  ● Any trust       │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │                    │  │  │ 1950-2024      │ 1880-2024      │ 1850-2023     ││  │
│  │  ─────────────     │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │  [Clear Filters]   │  │  │ ✓ API access   │ ✓ API access  │ ✗ Download   ││  │
│  │                    │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │                    │  │  │ Gov (Verified) │ Gov (Verified) │ Academic     ││  │
│  │                    │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │                    │  │  │ Public Domain  │ Public Domain │ CC-BY 4.0    ││  │
│  │                    │  │  ├───────────────┼───────────────┼───────────────┤│  │
│  │                    │  │  │ 🟢 2,847       │ 🟡 1,203       │ 🔴 892        ││  │
│  │                    │  │  └───────────────┴───────────────┴───────────────┘│  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  ┌─────────────────────────────────────────────┐  │  │  │
│  │                    │  │  │ 🏆 Best Overall: NOAA Global Surface      │  │  │  │
│  │                    │  │  │     Temperatures — largest, most recent,   │  │  │  │
│  │                    │  │  │     verified, and API-accessible.         │  │  │  │
│  │                    │  │  └─────────────────────────────────────────────┘  │  │  │
│  │                    │  │                                                 │  │  │
│  │                    │  │  ┌─────────────────────────────────────────────┐  │  │  │
│  │                    │  │  │  Rate these results for future reference:          │  │  │
│  │                    │  │  │                                                   │  │  │
│  │                    │  │  │  NOAA Global:    [★][★][★][★][☆]   │   Relevance  │  │  │
│  │                    │  │  │  NASA GISS:      [★][★][★][★][☆]   │               │  │  │
│  │                    │  │  │  HadCRUT5:       [★][★][★][☆][☆]                  │  │  │
│  │                    │  │  │                                                   │  │  │
│  │                    │  │  │  [Export Comparison]                              │  │  │  │
│  │                    │  │  │                                         [X] │  │  │  │
│  │                    │  │  └─────────────────────────────────────────────┘  │  │  │
│  │                    │  └─────────────────────────────────────────────────────┘  │  │
│  │                    │                                                         │  │
│  └────────────────────┴─────────────────────────────────────────────────────────┘  │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### Example Query-Response Pairs

#### Query 1: Complex Natural Language

```
user: "I need climate datasets for studying urban heat island effects,
       ideally with fine-grained spatial resolution (<1km) and
       satellite-derived temperature data from the past 5 years.
       I'm particularly interested in datasets that include
       land surface temperature measurements."

ai: "I found 8 datasets matching your criteria.

     🔥 Best Match: NASA MODIS Land Surface Temperature
        • 1km resolution, global coverage, 2019-2024
        • API access, NetCDF/GeoTIFF formats
        • NASA Earthdata verified, 4.8★

     Related findings:
     • 5 of 8 datasets include urban area masks
     • 3 datasets have validated ground truth comparisons
     • All 8 support spatial subsetting via API

     💡 Suggestion: Add filter for 'urban mask included'?
        [Yes, Filter]  [Skip]"
```

#### Query 2: Iterative Refinement

```
user: "Show me marine datasets"

ai: "I found 247 marine-related datasets. To help narrow:

     What aspect of marine data?

     [🌊 Ocean Chemistry]  [🐠 Marine Biology]  [🌡️ Sea Temperature]
     [📡 Remote Sensing]  [🌊 Sea Level Rise]  [🎣 Fisheries]

user: "Sea Temperature"

ai: "Found 34 sea temperature datasets.

     🔥 Best Match: NOAA OISST v2 (Daily Sea Surface Temperature)
        • 0.25° resolution, global, 1982-present
        • API access, NetCDF format
        • 4.9★, 5,200+ citations

     Showing results filtered: Sea Temperature"
```

#### Query 3: Comparative Intent

```
user: "Compare ERA5 reanalysis data with MERRA-2 for atmospheric studies"

ai: "Found both datasets. Here's a quick comparison:

     ┌─────────────────┬────────────────────┬────────────────────┐
     │                 │ ERA5 (ECMWF)        │ MERRA-2 (NASA)      │
     ├─────────────────┼────────────────────┼────────────────────┤
     │ Resolution      │ 0.25° (31km)        │ 0.5° × 0.625°       │
     │ Time Range      │ 1940-present        │ 1980-present        │
     │ Variables       │ 100+ atmospheric    │ 70+ atmospheric     │
     │ Update Freq    │ Hourly (archive)    │ Hourly (delayed)    │
     │ File Size      │ 240 TB total        │ 150 TB total        │
     │ API Access     │ ✓ CDS API           ✓ ✓ GES DISC API       │
     │ License        │ CC-BY-4.0           │ Public Domain       │
     │ Rating         │ ★★★★★ (4.9)         │ ★★★★☆ (4.7)         │
     └─────────────────┴────────────────────┴────────────────────┘

     🏆 For atmospheric studies: ERA5 has more variables;
        MERRA-2 better for long-term NASA integration.

     [Select Both for Export]  [View Details]  [Search Alternatives]"
```

#### Query 4: Export/Report Intent

```
user: "Export my findings for a grant proposal on urban heat islands"

ai: "I'll generate a summary for your grant proposal.

     ┌─────────────────────────────────────────────────────────────┐
     │  EXPORT SUMMARY: Urban Heat Island Datasets                 │
     │  Generated: February 10, 2025                               │
     ├─────────────────────────────────────────────────────────────┤
     │                                                             │
     │  Executive Summary                                          │
     │  ─────────────────                                          │
     │  This search identified 8 high-quality datasets suitable    │
     │  for urban heat island research, focusing on:               │
     │  • Fine-grained (<1km) spatial resolution                   │
     │  • Satellite-derived land surface temperature              │
     │  • 2019-2024 temporal coverage                             │
     │                                                             │
     │  Recommended Datasets                                       │
     │  ─────────────────                                          │
     │  1. NASA MODIS Land Surface Temperature (Primary)          │
     │     • 1km resolution, daily/nightly observations           │
     │     • Global urban area validation masks available         │
     │     • NASA Earthdata API access                            │
     │                                                             │
     │  2. Landsat 8/9 Thermal Infrared Sensor (Secondary)        │
     │     • 100m resolution, U.S. coverage                       │
     │     • Highest resolution in public archive                 │
     │     • USGS EarthExplorer access                            │
     │                                                             │
     │  3. VIIRS Land Surface Temperature (Supplementary)         │
     │     • 750m resolution, global daily coverage               │
     │     • 2012-present continuous record                       │
     │                                                             │
     │  Citation Format (APA 7th):                                 │
     │  ───────────────────────                                   │
     │  NASA MODIS Land Surface Temperature. (2024). NASA Earth    │
     │  Data. https://modis.lst.earthdata.nasa.gov                │
     │                                                             │
     └─────────────────────────────────────────────────────────────┘

     [Download PDF Report]  [Copy Citations]  [Save to Projects]"
```

---

### Interaction States

| State              | Visual Indicator                  | Description                    |
|--------------------|-----------------------------------|--------------------------------|
| **Idle**           | "[Type your query...]"            | Waiting for user input         |
| **Thinking**       | Animated dots (...)               | AI processing query            |
| **Searching**      | "Searching X repositories..."     | Query execution                |
| **Results**        | Dataset cards with badges         | Results displayed              |
| **Refining**       | Smart chip options                | Clarification requested        |
| **Loading Detail** | Skeleton spinner                  | Detail view loading            |
| **Exporting**      | Progress bar                      | Report generation              |
| **Error**          | Red outline + message             | Failed query, retry option     |
| **Empty**          | "No results found" + suggestions  | Zero results state             |

---

### Accessibility Notes

- **Keyboard navigation**: Tab through filters, chat input, results
- **Screen readers**: ARIA labels on all interactive elements
- **Focus indicators**: Visible outline on all focused elements
- **Color independence**: All indicators have text/icon backup
- **Loading states**: Announced via `aria-live` regions
- **Error messages**: Descriptive, with recovery suggestions
