import {
  Box,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import React from 'react';
import VerifiedUser from '@mui/icons-material/VerifiedUser';
import Groups from '@mui/icons-material/Groups';
import AccountBalance from '@mui/icons-material/AccountBalance';
import Public from '@mui/icons-material/Public';
import { TrustIndicator as TrustIndicatorType } from '../../../types/ai-search.types';

interface TrustIndicatorsProps {
  /** Trust indicators to display */
  indicators: TrustIndicatorType[];
  /** Size variant */
  size?: 'small' | 'medium';
}

/**
 * Trust Indicators - Visual indicators showing dataset quality/trust signals.
 * Essential for scientific use cases where data provenance matters.
 */
export const TrustIndicators: React.FC<TrustIndicatorsProps> = ({
  indicators,
  size = 'small',
}) => {
  const theme = useTheme();

  const getIcon = (type: string) => {
    switch (type) {
      case 'verified':
        return <VerifiedUser fontSize={size === 'small' ? 'small' : 'medium'} />;
      case 'peer-reviewed':
        return <Groups fontSize={size === 'small' ? 'small' : 'medium'} />;
      case 'government':
        return <AccountBalance fontSize={size === 'small' ? 'small' : 'medium'} />;
      default:
        return <Public fontSize={size === 'small' ? 'small' : 'medium'} />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'verified':
        return theme.palette.success.main;
      case 'peer-reviewed':
        return theme.palette.info.main;
      case 'government':
        return theme.palette.warning.main;
      default:
        return theme.palette.grey[500];
    }
  };

  return (
    <Stack direction="row" spacing={0.5} aria-label="Trust indicators">
      {indicators.map((indicator, idx) => (
        <Tooltip key={idx} title={indicator.description} arrow>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: getColor(indicator.type),
              bgcolor: `${getColor(indicator.type)}15`,
              borderRadius: 1,
              padding: 0.5,
              cursor: 'help',
            }}
            aria-label={indicator.label}
          >
            {getIcon(indicator.type)}
          </Box>
        </Tooltip>
      ))}
    </Stack>
  );
};

/**
 * Pre-defined trust indicators for common data sources.
 */
export const getDefaultTrustIndicators = (publisher: string): TrustIndicatorType[] => {
  const indicators: TrustIndicatorType[] = [];

  // USGS and government sources
  if (publisher.toLowerCase().includes('usgs') || publisher.toLowerCase().includes('government')) {
    indicators.push({
      type: 'government',
      label: 'Government Source',
      description: 'Data from a federal or state government agency',
    });
  }

  // USGS Data Release
  if (publisher.toLowerCase().includes('data release')) {
    indicators.push({
      type: 'verified',
      label: 'Verified Data Release',
      description: 'USGS verified data release with metadata standards',
    });
  }

  // Peer reviewed indicator (placeholder for actual peer-review data)
  indicators.push({
    type: 'peer-reviewed',
    label: 'Peer Reviewed',
    description: 'Associated with peer-reviewed publication',
  });

  return indicators;
};

/**
 * Single trust badge component for compact display.
 */
export const TrustBadge: React.FC<{ indicator: TrustIndicatorType }> = ({
  indicator,
}) => {
  const theme = useTheme();

  const getColor = () => {
    switch (indicator.type) {
      case 'verified':
        return theme.palette.success.main;
      case 'peer-reviewed':
        return theme.palette.info.main;
      case 'government':
        return theme.palette.warning.main;
      default:
        return theme.palette.grey[500];
    }
  };

  return (
    <Tooltip title={indicator.description} arrow>
      <Typography
        variant="caption"
        sx={{
          color: getColor(),
          fontWeight: 'medium',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.5,
        }}
      >
        {indicator.label}
      </Typography>
    </Tooltip>
  );
};
