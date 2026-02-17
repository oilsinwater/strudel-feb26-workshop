import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Rating,
} from '@mui/material';
import {
  Close as CloseIcon,
  StarBorder as StarBorderIcon,
  Download as DownloadIcon,
  CompareArrows as CompareIcon,
} from '@mui/icons-material';
import { ConfidenceBadge } from './ConfidenceBadge';
import { TrustIndicators } from './TrustIndicators';
import { CitationExport } from './CitationExport';
import { AISummary, TrustIndicator } from '../../../types/ai-search.types';

interface ComparisonViewProps {
  open: boolean;
  onClose: () => void;
  datasets: any[];
  aiSummary?: AISummary;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  open,
  onClose,
  datasets,
  aiSummary,
}) => {
  const [ratings, setRatings] = useState<Record<string, number>>({});

  // If no datasets selected, show message
  if (datasets.length === 0) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Compare Datasets
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <CompareIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No Datasets Selected
            </Typography>
            <Typography color="text.secondary">
              Select datasets from the search results to compare them side by side.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Close</Button>
        </DialogActions>
      </Dialog>
    );
  }

  const handleRatingChange = (datasetId: string, value: number) => {
    setRatings((prev) => ({ ...prev, [datasetId]: value }));
  };

  const getAttributeValue = (dataset: any, attribute: string): string => {
    switch (attribute) {
      case 'title':
        return dataset.title || 'N/A';
      case 'category':
        return dataset.category || 'N/A';
      case 'size':
        return dataset.size || 'Unknown';
      case 'format':
        return dataset.format || 'Unknown';
      case 'year':
        return dataset.year || 'Unknown';
      case 'source':
        return dataset.source || 'USGS';
      case 'license':
        return dataset.license || 'Public Domain';
      default:
        return String(dataset[attribute] || 'N/A');
    }
  };

  const comparisonAttributes = [
    { key: 'title', label: 'Dataset Name' },
    { key: 'category', label: 'Category' },
    { key: 'size', label: 'Size' },
    { key: 'format', label: 'Format' },
    { key: 'year', label: 'Year' },
    { key: 'source', label: 'Source' },
    { key: 'license', label: 'License' },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6">Comparing {datasets.length} Datasets</Typography>
            {aiSummary && (
              <Typography variant="caption" color="text.secondary">
                AI Summary: {aiSummary.text}
              </Typography>
            )}
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {/* AI Recommendation Banner */}
        {aiSummary && (
          <Paper
            elevation={0}
            sx={{
              bgcolor: 'success.50',
              p: 2,
              mb: 2,
              borderLeft: 4,
              borderColor: 'success.main',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography variant="subtitle2" color="success.main">
                AI Recommendation
              </Typography>
              <ConfidenceBadge confidence={aiSummary.confidence} />
            </Box>
            <Typography variant="body2">
              {datasets[0]?.title} is recommended as the best overall match based on your query criteria.
            </Typography>
          </Paper>
        )}

        {/* Comparison Table */}
        <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                <TableCell sx={{ width: 150, fontWeight: 'bold' }}>Attribute</TableCell>
                {datasets.map((dataset) => (
                  <TableCell key={dataset.id} sx={{ minWidth: 180 }}>
                    <Typography variant="subtitle2" noWrap>
                      {dataset.title}
                    </Typography>
                    <TrustIndicators
                      indicators={
                        dataset.verified
                          ? [{ type: 'verified', label: 'Verified', description: 'Verified by USGS' }]
                          : []
                      }
                    />
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {comparisonAttributes.map((attr) => (
                <TableRow key={attr.key}>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 'medium' }}>
                    {attr.label}
                  </TableCell>
                  {datasets.map((dataset) => (
                    <TableCell key={`${dataset.id}-${attr.key}`}>
                      <Chip
                        label={getAttributeValue(dataset, attr.key)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))}

              {/* Trust Indicators Row */}
              <TableRow>
                <TableCell component="th" scope="row" sx={{ fontWeight: 'medium' }}>
                  Trust Level
                </TableCell>
                {datasets.map((dataset) => (
                  <TableCell key={`${dataset.id}-trust`}>
                    <TrustIndicators
                      indicators={[
                        dataset.verified && {
                          type: 'verified' as const,
                          label: 'Verified',
                          description: 'Verified by USGS',
                        },
                        dataset.doi && {
                          type: 'peer-reviewed' as const,
                          label: 'Peer Reviewed',
                          description: 'Has DOI',
                        },
                      ].filter(Boolean) as TrustIndicator[]}
                    />
                  </TableCell>
                ))}
              </TableRow>

              {/* User Rating Row */}
              <TableRow>
                <TableCell component="th" scope="row" sx={{ fontWeight: 'medium' }}>
                  Your Rating
                </TableCell>
                {datasets.map((dataset) => (
                  <TableCell key={`${dataset.id}-rating`}>
                    <Rating
                      value={ratings[dataset.id] || 0}
                      onChange={(_, v) => handleRatingChange(dataset.id, v || 0)}
                      size="small"
                      emptyIcon={<StarBorderIcon fontSize="inherit" />}
                    />
                  </TableCell>
                ))}
              </TableRow>

              {/* Summary Row */}
              <TableRow>
                <TableCell component="th" scope="row" sx={{ fontWeight: 'medium' }}>
                  Summary
                </TableCell>
                {datasets.map((dataset) => (
                  <TableCell key={`${dataset.id}-summary`}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      {dataset.summary?.slice(0, 100)}
                      {dataset.summary?.length > 100 ? '...' : ''}
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>

              {/* Actions Row */}
              <TableRow>
                <TableCell component="th" scope="row" sx={{ fontWeight: 'medium' }}>
                  Actions
                </TableCell>
                {datasets.map((dataset) => (
                  <TableCell key={`${dataset.id}-actions`}>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Button size="small">View</Button>
                      <Button size="small">Download</Button>
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Export Options */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Export Options
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button variant="outlined" size="small" startIcon={<DownloadIcon />}>
              Export as CSV
            </Button>
            <Button variant="outlined" size="small" startIcon={<DownloadIcon />}>
              Export as JSON
            </Button>
            <Button variant="outlined" size="small" startIcon={<DownloadIcon />}>
              Generate PDF Report
            </Button>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained" startIcon={<DownloadIcon />}>
          Download All Selected
        </Button>
      </DialogActions>

      {/* Citation Export */}
      <CitationExport
        citation={{
          title: datasets.map((d) => d.title).join(', '),
          authors: datasets.flatMap((d) => d.authors || ['USGS']),
          publicationDate: new Date().toISOString(),
          publisher: 'USGS',
          formatted: datasets
            .map((d) => `${d.title}. ${d.authors?.join(', ') || 'USGS'}. ${d.year || ''}.`)
            .join('\n\n'),
        }}
      />
    </Dialog>
  );
};
