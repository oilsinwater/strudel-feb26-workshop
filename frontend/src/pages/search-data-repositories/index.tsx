import FilterAltIcon from '@mui/icons-material/FilterAlt';
import SortIcon from '@mui/icons-material/Sort';
import ChatIcon from '@mui/icons-material/Chat';
import CompareIcon from '@mui/icons-material/CompareArrows';
import DownloadIcon from '@mui/icons-material/Download';
import PsychologyIcon from '@mui/icons-material/Psychology';
import {
  Box,
  Button,
  Fab,
  Pagination,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
  Drawer,
  Alert,
  Badge,
  Tooltip,
} from '@mui/material';
import React, { useState, useEffect, useCallback } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { PageHeader } from '../../components/PageHeader';
import { FilterConfig, DataFilter } from '../../types/filters.types';
import { FilterContext } from '@strudel-science/components';
import { useListQuery } from '../../hooks/useListQuery';
import { filterData } from '../../utils/filters.utils';

// AI-Enhanced components
import { AIChatSidebar } from './-components/AIChatSidebar';
import { AIEnhancedDataListCard } from './-components/AIEnhancedDataListCard';
import { ConfidenceBadge } from './-components/ConfidenceBadge';
import { DatasetDetailModal } from './-components/DatasetDetailModal';
import { ComparisonView } from './-components/ComparisonView';
import { RefinementSuggestions } from './-components/RefinementSuggestions';
import { ExportReport } from './-components/ExportReport';
import { ChatMessage, FilterSuggestion, AIServiceStatus, AISummary } from '../../types/ai-search.types';

export const Route = createFileRoute('/search-data-repositories/')({
  component: DatasetExplorer,
});

// ============================================================================
// MOCK AI SERVICE - Simulates AI-powered search responses
// ============================================================================

const mockAIService = async (
  query: string,
  datasets: any[]
): Promise<{
  message: string;
  suggestedFilters: FilterSuggestion[];
  suggestedDatasets: number[];
  summary: AISummary;
  relatedSearches: string[];
  pivots: string[];
  confidence: AIServiceStatus;
}> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const queryLower = query.toLowerCase();
  const keywords = queryLower.split(/\s+/);

  // Score datasets based on query relevance
  const scored = datasets.map((dataset) => {
    let score = 0;
    const titleLower = (dataset.title || '').toLowerCase();
    const summaryLower = (dataset.summary || '').toLowerCase();
    const tagsLower = (dataset.tags || []).join(' ').toLowerCase();
    const categoryLower = (dataset.category || '').toLowerCase();

    keywords.forEach((keyword) => {
      if (titleLower.includes(keyword)) score += 3;
      if (summaryLower.includes(keyword)) score += 2;
      if (tagsLower.includes(keyword)) score += 2;
      if (categoryLower.includes(keyword)) score += 1.5;
    });

    return { ...dataset, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const topMatches = scored.filter((d) => d.score > 0).slice(0, 3);
  const matchCount = scored.filter((d) => d.score > 0).length;

  const aiSummary: AISummary = {
    text: `Found ${matchCount} datasets matching "${query}". Top results focus on ${topMatches.map((m) => m.category).filter(Boolean).slice(0, 2).join(' and ')} topics.`,
    confidence: matchCount > 0 ? 'high' : 'medium',
    highlightedAttributes: ['title', 'category', 'tags', 'summary'],
    generatedAt: new Date().toISOString(),
  };

  const suggestedFilters: FilterSuggestion[] = [];
  if (queryLower.includes('groundwater')) {
    suggestedFilters.push({ field: 'category', value: 'Groundwater', reason: 'Query mentions groundwater' });
  }
  if (queryLower.includes('fire') || queryLower.includes('fires')) {
    suggestedFilters.push({ field: 'category', value: 'Fires', reason: 'Query mentions fire-related data' });
  }
  if (queryLower.includes('flood')) {
    suggestedFilters.push({ field: 'category', value: 'Floods', reason: 'Query mentions flood data' });
  }

  // Generate related searches and pivots
  const relatedSearches: string[] = [];
  const pivots: string[] = [];

  if (queryLower.includes('water') || queryLower.includes('groundwater')) {
    relatedSearches.push('water quality data', 'stream flow measurements');
    pivots.push('Hydrology', 'Water Quality', 'Surface Water');
  }
  if (queryLower.includes('fire')) {
    relatedSearches.push('burn severity data', 'fire history');
    pivots.push('Wildfires', 'Burned Area', 'Fire Ecology');
  }

  return {
    message: `I found ${matchCount} datasets related to "${query}". ${suggestedFilters.length > 0 ? 'Try filtering by specific attributes to narrow results.' : ''}`,
    suggestedFilters,
    suggestedDatasets: scored.filter((d) => d.score > 0).slice(0, 5).map((d) => d.id),
    summary: aiSummary,
    relatedSearches,
    pivots,
    confidence: 'available' as AIServiceStatus,
  };
};

// ============================================================================
// FILTER CONFIGURATION
// ============================================================================

const filterConfigs: FilterConfig[] = [
  {
    field: 'category',
    label: 'Category',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        { label: 'Groundwater', value: 'Groundwater' },
        { label: 'Fires', value: 'Fires' },
        { label: 'Floods', value: 'Floods' },
        { label: 'Earthquakes', value: 'Earthquakes' },
        { label: 'Biology', value: 'Biology' },
      ],
    },
  },
  {
    field: 'tags',
    label: 'Tags',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        { label: 'Boreal forest', value: 'Boreal forest' },
        { label: 'Carbon and greenhouse gas emissions', value: 'Carbon and greenhouse gas emissions' },
        { label: 'Ecology', value: 'Ecology' },
        { label: 'USGS Data Catalog (SDC)', value: 'USGS Data Catalog (SDC)' },
      ],
    },
  },
  {
    field: 'publication_date',
    label: 'Publication Date',
    operator: 'between-dates-inclusive',
    filterComponent: 'DateRange',
  },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

function DatasetExplorer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Core state
  const [previewItem, setPreviewItem] = useState<any>();
  const [showFiltersPanel, setShowFiltersPanel] = useState(true);

  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [offset, setOffset] = useState((page - 1) * pageSize);
  const [total, setTotal] = useState(1);
  const [paginatedCards, setPaginatedCards] = useState<any[]>([]);

  // AI Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiServiceStatus, setAiServiceStatus] = useState<AIServiceStatus>('available');
  const [aiSummary, setAiSummary] = useState<AISummary | null>(null);
  const [activeAISession, setActiveAISession] = useState(false);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState<any>(null);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [refinementOpen, setRefinementOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<any[]>([]);

  // Refinement state
  const [relatedSearches, setRelatedSearches] = useState<string[]>([]);
  const [pivots, setPivots] = useState<string[]>([]);

  // Query mode
  const queryMode: 'client' | 'server' = 'client';
  const { isPending, isError, data, error } = useListQuery({
    activeFilters: [] as DataFilter[],
    dataSource: 'dummy-data/datasets.json',
    filterConfigs,
    offset,
    page,
    pageSize,
    queryMode,
    staticParams: null,
  });

  const activeFilters: Array<DataFilter> = new Array<DataFilter>();
  const cards = filterData(data, activeFilters, filterConfigs, searchTerm);

  // Pagination effects
  useEffect(() => {
    if (cards) {
      setTotal(cards.length);
    }
  }, [cards]);

  useEffect(() => {
    setOffset((page - 1) * pageSize);
  }, [page]);

  useEffect(() => {
    if (cards) {
      setPaginatedCards(
        cards.filter((_card: any, i: number) => {
          return i >= offset && i < offset + pageSize;
        })
      );
    }
  }, [cards, offset]);

  // Handle AI query submission
  const handleAIQuery = useCallback(
    async (query: string) => {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: query,
        role: 'user',
        timestamp: new Date().toISOString(),
      };
      setChatMessages((prev) => [...prev, userMessage]);
      setIsGenerating(true);
      setActiveAISession(true);

      try {
        const allCards = cards || data || [];
        const response = await mockAIService(query, allCards);

        const aiMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content: response.message,
          role: 'ai',
          timestamp: new Date().toISOString(),
          suggestedFilters: response.suggestedFilters,
          suggestedDatasets: response.suggestedDatasets,
        };
        setChatMessages((prev) => [...prev, aiMessage]);
        setAiSummary(response.summary);
        setAiServiceStatus(response.confidence);
        setRelatedSearches(response.relatedSearches);
        setPivots(response.pivots);
      } catch (err) {
        setAiServiceStatus('unavailable');
        const errorMessage: ChatMessage = {
          id: Date.now().toString(),
          content: 'Sorry, I encountered an error processing your request. Please try again.',
          role: 'ai',
          timestamp: new Date().toISOString(),
        };
        setChatMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsGenerating(false);
      }
    },
    [cards, data]
  );

  const handleFilterClick = (filter: FilterSuggestion) => {
    console.log('Apply filter:', filter);
    const message: ChatMessage = {
      id: Date.now().toString(),
      content: `Filter applied: ${filter.field} = ${filter.value}`,
      role: 'ai',
      timestamp: new Date().toISOString(),
    };
    setChatMessages((prev) => [...prev, message]);
  };

  const handleClearChat = () => {
    setChatMessages([]);
    setAiSummary(null);
    setActiveAISession(false);
    setRelatedSearches([]);
    setPivots([]);
  };

  // Dataset interactions
  const handleViewDetails = (dataset: any) => {
    setSelectedDataset(dataset);
    setDetailModalOpen(true);
  };

  const handleAddToCompare = (dataset: any) => {
    if (!selectedForCompare.find((d) => d.id === dataset.id)) {
      const updated = [...selectedForCompare, dataset];
      setSelectedForCompare(updated);
      if (updated.length >= 2) {
        // Auto-open comparison view when 2+ selected
        setComparisonOpen(true);
      }
    }
  };

  const handleSearchRelated = (query: string) => {
    setSearchTerm(query);
    handleAIQuery(query);
  };

  const handleApplyFilter = (filter: FilterSuggestion) => {
    handleFilterClick(filter);
    // Also apply as search term
    setSearchTerm(`${filter.field}:${filter.value}`);
  };

  const handleToggleFilters = () => setShowFiltersPanel(!showFiltersPanel);
  const handleSearch: React.ChangeEventHandler<HTMLInputElement> = (evt) => {
    setSearchTerm(evt.target.value);
  };
  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <FilterContext>
      <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
        {/* Main Content Area */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <PageHeader
            pageTitle="Search Data Repositories"
            description="AI-powered search for scientific datasets"
            sx={{ padding: 2, borderBottom: 1, borderColor: 'divider' }}
          />

          {/* AI Summary Banner */}
          {activeAISession && aiSummary && (
            <Alert
              severity={aiSummary.confidence === 'high' ? 'success' : 'warning'}
              icon={<ConfidenceBadge confidence={aiSummary.confidence} showLabel />}
              sx={{ mx: 2, mt: 2 }}
              action={
                <Button color="inherit" size="small" onClick={() => setRefinementOpen(true)}>
                  Suggestions
                </Button>
              }
            >
              <Typography variant="body2">{aiSummary.text}</Typography>
            </Alert>
          )}

          {/* Search Bar */}
          <Paper elevation={0} sx={{ m: 2, p: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button startIcon={<FilterAltIcon />} onClick={handleToggleFilters}>
                Filters
              </Button>
              <Button startIcon={<SortIcon />}>Sort</Button>
              <TextField
                variant="outlined"
                placeholder="Search datasets or ask AI..."
                size="small"
                fullWidth
                value={searchTerm}
                onChange={handleSearch}
              />
              {/* Quick action buttons */}
              <Tooltip title="AI Suggestions">
                <span>
                  <Button
                    variant={activeAISession ? 'contained' : 'outlined'}
                    color="secondary"
                    startIcon={<PsychologyIcon />}
                    onClick={() => setRefinementOpen(true)}
                    disabled={!activeAISession}
                  >
                    AI
                  </Button>
                </span>
              </Tooltip>
            </Stack>
          </Paper>

          {/* Results Area */}
          <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
            <Stack spacing={2}>
              {isPending && (
                <Box>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} height={120} sx={{ mb: 1 }} />
                  ))}
                </Box>
              )}

              {isError && <Typography color="error">Error: {error.message}</Typography>}

              {queryMode === 'client' && cards && cards.length > 0 && (
                <>
                  {paginatedCards?.map((item: any) => (
                    <AIEnhancedDataListCard
                      key={item.id}
                      item={item}
                      aiSummary={activeAISession && aiSummary ? aiSummary : undefined}
                      matchConfidence={activeAISession ? 'high' : undefined}
                      previewItem={previewItem}
                      setPreviewItem={setPreviewItem}
                      onViewDetails={() => handleViewDetails(item)}
                      onAddToCompare={() => handleAddToCompare(item)}
                      isSelectedForCompare={selectedForCompare.some((d) => d.id === item.id)}
                    />
                  ))}
                </>
              )}

              {cards && cards.length === 0 && <Typography>No datasets match your search</Typography>}
            </Stack>
          </Box>

          {/* Pagination */}
          <Pagination
            count={Math.ceil(total / pageSize)}
            page={page}
            onChange={handlePageChange}
            sx={{ p: 2 }}
          />
        </Box>

        {/* AI Chat Sidebar (Desktop) */}
        {!isMobile && (
          <Box sx={{ width: 360, flexShrink: 0 }}>
            <AIChatSidebar
              messages={chatMessages}
              serviceStatus={aiServiceStatus}
              isGenerating={isGenerating}
              onQuerySubmit={handleAIQuery}
              onFilterClick={handleFilterClick}
              onClearChat={handleClearChat}
            />
          </Box>
        )}
      </Box>

      {/* Mobile AI Sidebar Drawer */}
      <Drawer
        anchor="right"
        open={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        PaperProps={{ sx: { width: '100%', maxWidth: 360 } }}
      >
        <AIChatSidebar
          messages={chatMessages}
          serviceStatus={aiServiceStatus}
          isGenerating={isGenerating}
          onQuerySubmit={handleAIQuery}
          onFilterClick={handleFilterClick}
          onClearChat={handleClearChat}
        />
      </Drawer>

      {/* Floating Action Buttons */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          display: 'flex',
          gap: 1,
          zIndex: 1000,
        }}
      >
        {/* Compare FAB */}
        <Tooltip title={`Compare (${selectedForCompare.length} selected)`}>
          <Badge badgeContent={selectedForCompare.length} color="primary">
            <Fab
              color="primary"
              size="small"
              onClick={() => setComparisonOpen(true)}
              disabled={selectedForCompare.length < 2}
            >
              <CompareIcon />
            </Fab>
          </Badge>
        </Tooltip>

        {/* Export FAB */}
        <Tooltip title="Export Report">
          <Fab color="secondary" size="small" onClick={() => setExportOpen(true)} disabled={selectedForCompare.length === 0}>
            <DownloadIcon />
          </Fab>
        </Tooltip>

        {/* Mobile AI FAB */}
        {isMobile && (
          <Tooltip title="AI Assistant">
            <Fab color="secondary" size="small" onClick={() => setMobileSidebarOpen(true)}>
              <ChatIcon />
            </Fab>
          </Tooltip>
        )}
      </Box>

      {/* Dataset Detail Modal */}
      <DatasetDetailModal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        dataset={selectedDataset}
        aiSummary={aiSummary || undefined}
      />

      {/* Comparison View Modal */}
      <ComparisonView
        open={comparisonOpen}
        onClose={() => setComparisonOpen(false)}
        datasets={selectedForCompare}
        aiSummary={aiSummary || undefined}
      />

      {/* Refinement Suggestions Modal */}
      <RefinementSuggestions
        open={refinementOpen}
        onClose={() => setRefinementOpen(false)}
        suggestions={{
          relatedSearches,
          filterSuggestions: chatMessages[chatMessages.length - 1]?.suggestedFilters || [],
          pivots,
        }}
        onApplyFilter={handleApplyFilter}
        onSearchRelated={handleSearchRelated}
      />

      {/* Export Report Modal */}
      <ExportReport
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        datasets={selectedForCompare}
        aiSummary={aiSummary || undefined}
      />
    </FilterContext>
  );
}

export default DatasetExplorer;
