import { Box, Stack, Typography, Chip, Paper } from '@mui/material';
import React from 'react';
import { AppLink } from '../../../components/AppLink';
import { AISummary, ConfidenceLevel, TrustIndicator } from '../../../types/ai-search.types';
import { ConfidenceBadge, ConfidenceIndicator } from './ConfidenceBadge';
import { TrustIndicators } from './TrustIndicators';

interface AIEnhancedDataListCardProps {
  /** Dataset item */
  item: {
    id: number;
    title: string;
    summary?: string;
    tags?: string[];
    category?: string;
    publication_date?: string;
    doi?: string;
    originator?: string;
    publisher?: string;
  };
  /** AI-generated summary (optional) */
  aiSummary?: AISummary;
  /** Trust indicators (optional, auto-generated from publisher if not provided) */
  trustIndicators?: TrustIndicator[];
  /** Confidence level for this dataset match */
  matchConfidence?: ConfidenceLevel;
  /** Currently selected item */
  previewItem?: any;
  /** Set selected item */
  setPreviewItem?: React.Dispatch<React.SetStateAction<any>>;
  /** Whether this is a "best match" recommendation */
  isBestMatch?: boolean;
  /** Callback when view details is clicked */
  onViewDetails?: () => void;
  /** Callback when add to compare is clicked */
  onAddToCompare?: () => void;
  /** Whether this item is selected for comparison */
  isSelectedForCompare?: boolean;
}

/**
 * AI-Enhanced Data List Card - Enhanced version with AI summaries, confidence, and trust indicators.
 * Part of the AI-integrated search variation with progressive disclosure.
 */
export const AIEnhancedDataListCard: React.FC<AIEnhancedDataListCardProps> = ({
  item,
  aiSummary,
  trustIndicators,
  matchConfidence,
  previewItem,
  setPreviewItem,
  isBestMatch = false,
  onViewDetails,
  onAddToCompare,
  isSelectedForCompare = false,
}) => {
  const handleItemClick = () => {
    if (onViewDetails) {
      onViewDetails();
    } else {
      setPreviewItem?.(item);
    }
  };

  // Auto-generate trust indicators from publisher if not provided
  const defaultTrustIndicators: TrustIndicator[] = trustIndicators || [];

  return (
    <Paper
      elevation={0}
      className={previewItem?.id === item.id ? 'selected' : ''}
      data-testid="ai-enhanced-data-list-card"
      onClick={handleItemClick}
      sx={{
        padding: 1.5,
        transition: '0.25s',
        border: 1,
        borderColor: isSelectedForCompare ? 'secondary.main' : (isBestMatch ? 'primary.main' : 'transparent'),
        borderLeft: isSelectedForCompare ? 4 : (isBestMatch ? 4 : 1),
        '&:hover': {
          bgcolor: 'neutral.light',
        },
        '&.selected': {
          bgcolor: 'primary.50',
          borderColor: 'primary.main',
        },
        cursor: onViewDetails || setPreviewItem ? 'pointer' : 'default',
      }}
    >
      <Stack spacing={1}>
        {/* Header Row: Title + Badges */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1}>
            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
              {isBestMatch && (
                <Chip
                  label="Best Match"
                  size="small"
                  color="primary"
                  sx={{ fontWeight: 'bold' }}
                />
              )}
              {isSelectedForCompare && (
                <Chip
                  label="Selected"
                  size="small"
                  color="secondary"
                  variant="outlined"
                />
              )}
              {matchConfidence && (
                <ConfidenceBadge confidence={matchConfidence} size="small" />
              )}
            </Stack>
            <Typography
              sx={{ color: 'primary.main', fontWeight: 'bold', mt: 0.5 }}
            >
              <AppLink
                to="/search-data-repositories/$id"
                params={{ id: String(item.id) }}
                underline="hover"
                onClick={(e) => e.stopPropagation()}
              >
                {item.title}
              </AppLink>
            </Typography>
          </Box>
        </Stack>

        {/* Trust Indicators */}
        {defaultTrustIndicators.length > 0 && (
          <TrustIndicators indicators={defaultTrustIndicators} size="small" />
        )}

        {/* AI Summary (if available) */}
        {aiSummary && (
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
              <Typography variant="caption" fontWeight="medium" color="text.secondary">
                AI Summary
              </Typography>
              <ConfidenceIndicator confidence={aiSummary.confidence} />
            </Stack>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '0.875rem',
              }}
            >
              {aiSummary.text}
            </Typography>
            {aiSummary.highlightedAttributes.length > 0 && (
              <Stack direction="row" spacing={0.5} sx={{ mt: 1 }}>
                {aiSummary.highlightedAttributes.map((attr: string, idx: number) => (
                  <Chip
                    key={idx}
                    label={attr}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: '0.7rem' }}
                  />
                ))}
              </Stack>
            )}
          </Box>
        )}

        {/* Fallback to regular summary if no AI summary */}
        {!aiSummary && item.summary && (
          <Typography
            sx={{
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: '2',
              display: '-webkit-box',
              overflow: 'hidden',
              fontSize: '0.875rem',
            }}
          >
            {item.summary}
          </Typography>
        )}

        {/* Tags Row */}
        {item.tags && (
          <Stack direction="row" spacing={0.5} flexWrap="wrap">
            {item.tags.slice(0, 4).map((tag, i) => (
              <Chip
                key={`${tag}-${i}`}
                label={tag}
                size="small"
                sx={{
                  fontSize: '0.7rem',
                  height: 20,
                }}
              />
            ))}
            {item.tags.length > 4 && (
              <Chip
                label={`+${item.tags.length - 4}`}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: '0.7rem',
                  height: 20,
                }}
              />
            )}
          </Stack>
        )}

        {/* Metadata Row */}
        <Stack direction="row" spacing={2} alignItems="center">
          {item.category && (
            <Typography variant="caption" color="text.secondary">
              Category: {item.category}
            </Typography>
          )}
          {item.publication_date && (
            <Typography variant="caption" color="text.secondary">
              Published: {new Date(item.publication_date).getFullYear()}
            </Typography>
          )}
          {item.doi && (
            <Typography variant="caption" color="text.secondary">
              DOI: {item.doi}
            </Typography>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
};

/**
 * Compact version for use in comparison views or smaller spaces.
 */
export const AIEnhancedDataListCardCompact: React.FC<AIEnhancedDataListCardProps> = ({
  item,
  aiSummary,
  matchConfidence,
  isBestMatch,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        padding: 1,
        border: 1,
        borderColor: isBestMatch ? 'primary.main' : 'divider',
        borderLeft: isBestMatch ? 3 : 1,
      }}
    >
      <Stack spacing={0.5}>
        <Stack direction="row" alignItems="center" spacing={1}>
          {isBestMatch && (
            <Chip label="Best" size="small" color="primary" sx={{ height: 18, fontSize: '0.65rem' }} />
          )}
          {matchConfidence && (
            <ConfidenceIndicator confidence={matchConfidence} />
          )}
        </Stack>
        <Typography
          variant="body2"
          sx={{
            color: 'primary.main',
            fontWeight: 'bold',
            WebkitLineClamp: 1,
            overflow: 'hidden',
          }}
        >
          {item.title}
        </Typography>
        {aiSummary && (
          <Typography variant="caption" color="text.secondary" sx={{ WebkitLineClamp: 2 }}>
            {aiSummary.text}
          </Typography>
        )}
      </Stack>
    </Paper>
  );
};
