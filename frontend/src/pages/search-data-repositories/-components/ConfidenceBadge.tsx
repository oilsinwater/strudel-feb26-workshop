import {
  Box,
  Chip,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import React from 'react';
import { ConfidenceLevel } from '../../../types/ai-search.types';

interface ConfidenceBadgeProps {
  /** Confidence level to display */
  confidence: ConfidenceLevel;
  /** Size variant */
  size?: 'small' | 'medium';
  /** Whether to show the label text */
  showLabel?: boolean;
  /** Optional custom tooltip text */
  tooltipText?: string;
}

/**
 * Confidence Badge - Visual indicator for AI-generated content confidence.
 * Helps users understand how certain the AI is about its suggestions or summaries.
 */
export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
  confidence,
  size = 'small',
  showLabel = true,
  tooltipText,
}) => {
  const theme = useTheme();

  const getConfidenceConfig = (level: ConfidenceLevel) => {
    switch (level) {
      case 'high':
        return {
          color: theme.palette.success.main,
          bgColor: theme.palette.success.light,
          label: 'High Confidence',
          icon: '●',
        };
      case 'medium':
        return {
          color: theme.palette.warning.main,
          bgColor: theme.palette.warning.light,
          label: 'Medium Confidence',
          icon: '○',
        };
      case 'low':
        return {
          color: theme.palette.error.main,
          bgColor: theme.palette.error.light,
          label: 'Low Confidence',
          icon: '◐',
        };
    }
  };

  const config = getConfidenceConfig(confidence);
  const defaultTooltip = `This ${confidence === 'high' ? 'suggestion' : 'AI-generated content'} has ${confidence} confidence based on available data.`;

  const chipSize = size === 'small' ? 'small' : 'medium';

  if (!config) return null;

  return (
    <Tooltip title={tooltipText || defaultTooltip} arrow>
      <Chip
        size={chipSize}
        label={showLabel ? config.label : config.icon}
        sx={{
          bgcolor: config.bgColor,
          color: config.color,
          fontWeight: 'medium',
          fontSize: size === 'small' ? '0.65rem' : '0.75rem',
          '& .MuiChip-label': {
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          },
        }}
        aria-label={`${config.label}`}
      />
    </Tooltip>
  );
};

/**
 * Compact inline confidence indicator for use within cards or tables.
 */
export const ConfidenceIndicator: React.FC<{ confidence: ConfidenceLevel }> = ({
  confidence,
}) => {
  const theme = useTheme();

  const getColor = (level: ConfidenceLevel) => {
    switch (level) {
      case 'high':
        return theme.palette.success.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.error.main;
    }
  };

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
      }}
      aria-label={`Confidence: ${confidence}`}
    >
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          bgcolor: getColor(confidence),
        }}
      />
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
        {confidence}
      </Typography>
    </Box>
  );
};
