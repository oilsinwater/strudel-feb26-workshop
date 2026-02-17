# AI-Integrated Search Feature for strudel-kit

## Summary

Added conversational AI search to help researchers find scientific datasets through natural language queries. Instead of keyword matching, users ask things like "climate data with API access after 2020" and get AI-summarized results with confidence scores.

---

## Specific Motivation and User Needs

**Problem:** Researchers spend 30-50% of time finding/cleaning data. Vocabulary mismatch (researcher terms ≠ metadata schemas) and attribute blindness limit discovery.

**User Needs:**
- Natural language queries over keyword search
- "Why this dataset" explanations, not just results
- Easy side-by-side comparison
- One-click citation formatting
- Trust transparency (verified/peer-reviewed sources)

---

## Key Features

| Feature | Purpose |
|---------|---------|
| **AI Chat Sidebar** | Natural language queries with example prompts and service status |
| **Smart Summaries** | AI-generated result summaries with high/medium/low confidence badges |
| **Trust Indicators** | Verified, peer-reviewed, government badges on datasets |
| **Dataset Detail Modal** | Tabbed view (Overview, Metadata, Related, Citations) |
| **Comparison View** | Side-by-side comparison of 2-4 datasets with AI recommendations |
| **Refinement Suggestions** | AI-suggested filters, related searches, topic pivots |
| **Export Report** | PDF/CSV/JSON exports with customizable content |
| **Citation Export** | APA, MLA, Chicago, BibTeX formats |

---

## Task Flow

### Discover → Evaluate → Export

```
1. Query: Type "groundwater data with API" → AI responds with summary + 12 results
      ↓
2. Refine (optional): Click "Suggestions" → Apply filter or pivot topic
      ↓
3. Select: Check 2-4 dataset cards → FAB enables comparison
      ↓
4. Compare: View side-by-side table → AI recommends "best overall"
      ↓
5. Export: Click FAB → Choose format (PDF/CSV) → Download report
```

---

## Considerations

**Edge Cases:**
- No results → Suggests alternative queries
- AI unavailable → Graceful fallback to traditional search
- Zero confidence → Warning + refine suggestion

**Accessibility:** ARIA labels, keyboard nav, focus indicators, aria-live for loading states

**Performance:** Lazy-loaded modals, paginated results (10/page), chat history capped at 50 messages

---

## Files Changed

**New:** `src/types/ai-search.types.ts`, `AIChatSidebar.tsx`, `AIEnhancedDataListCard.tsx`, `ConfidenceBadge.tsx`, `TrustIndicators.tsx`, `DatasetDetailModal.tsx`, `ComparisonView.tsx`, `RefinementSuggestions.tsx`, `ExportReport.tsx`, `CitationExport.tsx`

**Modified:** `src/pages/search-data-repositories/index.tsx`
