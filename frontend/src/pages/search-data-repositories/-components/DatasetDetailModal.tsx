import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Chip,
  Stack,
  Divider,
  IconButton,
  Tab,
  Tabs,
  Link,
  Paper,
} from '@mui/material';
import {
  Close as CloseIcon,
  Download as DownloadIcon,
  CompareArrows as CompareIcon,
  OpenInNew as OpenInNewIcon,
  ContentCopy as CopyIcon,
} from '@mui/icons-material';
import { TrustIndicators } from './TrustIndicators';
import { ConfidenceBadge } from './ConfidenceBadge';
import { CitationExport } from './CitationExport';
import { AISummary, TrustIndicator } from '../../../types/ai-search.types';

interface DatasetDetailModalProps {
  open: boolean;
  onClose: () => void;
  dataset: any;
  aiSummary?: AISummary;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index, ...other }: TabPanelProps) {
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  );
}

export const DatasetDetailModal: React.FC<DatasetDetailModalProps> = ({
  open,
  onClose,
  dataset,
  aiSummary,
}) => {
  const [tabValue, setTabValue] = useState(0);

  if (!dataset) return null;

  // Build trust indicators from dataset
  const trustIndicators: TrustIndicator[] = [];
  if (dataset.verified) {
    trustIndicators.push({
      type: 'verified',
      label: 'Verified',
      description: 'Dataset has been verified by USGS',
    });
  }
  if (dataset.doi) {
    trustIndicators.push({
      type: 'peer-reviewed',
      label: 'Peer Reviewed',
      description: 'Has DOI and peer-reviewed publication',
    });
  }

  const handleCopyCitation = () => {
    // In a real app, this would copy formatted citation
    navigator.clipboard.writeText(
      `${dataset.title}. ${dataset.authors?.join(', ') || 'USGS'}. ${dataset.year || ''}. ${dataset.doi || ''}`
    );
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h6" component="div">
              {dataset.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
              <TrustIndicators indicators={trustIndicators} />
              {aiSummary && <ConfidenceBadge confidence={aiSummary.confidence} />}
            </Box>
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Overview" />
          <Tab label="Metadata" />
          <Tab label="Related" />
          <Tab label="Citations" />
        </Tabs>

        {/* Overview Tab */}
        <TabPanel value={tabValue} index={0}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {dataset.summary || 'No summary available.'}
          </Typography>

          {aiSummary && (
            <Paper elevation={0} sx={{ bgcolor: 'primary.50', p: 2, mb: 2 }}>
              <Typography variant="subtitle2" color="primary.main" gutterBottom>
                AI Summary
              </Typography>
              <Typography variant="body2">{aiSummary.text}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                Generated: {new Date(aiSummary.generatedAt).toLocaleString()}
              </Typography>
            </Paper>
          )}

          <Divider sx={{ my: 2 }} />

          <Stack spacing={2}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Chip label={dataset.category || 'Uncategorized'} color="primary" size="small" />
              {dataset.tags?.map((tag: string) => (
                <Chip key={tag} label={tag} size="small" variant="outlined" />
              ))}
            </Box>

            <Box sx={{ display: 'flex', gap: 3 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Size
                </Typography>
                <Typography variant="body2">{dataset.size || 'Unknown'}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Format
                </Typography>
                <Typography variant="body2">{dataset.format || 'Unknown'}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Year
                </Typography>
                <Typography variant="body2">{dataset.year || 'Unknown'}</Typography>
              </Box>
            </Box>

            {dataset.download_url && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  component={Link}
                  href={dataset.download_url}
                  target="_blank"
                >
                  Download Data
                </Button>
                {dataset.access_url && (
                  <Button variant="outlined" startIcon={<OpenInNewIcon />} component={Link} href={dataset.access_url} target="_blank">
                    Access API
                  </Button>
                )}
              </Box>
            )}
          </Stack>
        </TabPanel>

        {/* Metadata Tab */}
        <TabPanel value={tabValue} index={1}>
          <Stack spacing={2}>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Dataset Information
              </Typography>
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    ID
                  </Typography>
                  <Typography variant="body2">{dataset.id}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Category
                  </Typography>
                  <Typography variant="body2">{dataset.category}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Source
                  </Typography>
                  <Typography variant="body2">{dataset.source || 'USGS'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    License
                  </Typography>
                  <Typography variant="body2">{dataset.license || 'Public Domain'}</Typography>
                </Box>
              </Stack>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Provenance
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Data collected and validated by USGS scientists. Quality assurance procedures applied.
              </Typography>
            </Box>
          </Stack>
        </TabPanel>

        {/* Related Datasets Tab */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Datasets related to this one based on topic and coverage
          </Typography>
          <Stack spacing={1}>
            {[1, 2, 3].map((i) => (
              <Paper key={i} elevation={0} sx={{ p: 1.5, border: 1, borderColor: 'divider' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      Related Dataset {i}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {100 - i * 10}% match • {dataset.category}
                    </Typography>
                  </Box>
                  <Button size="small">View</Button>
                </Box>
              </Paper>
            ))}
          </Stack>
        </TabPanel>

        {/* Citations Tab */}
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2">Cite this dataset</Typography>
            <IconButton size="small" onClick={handleCopyCitation}>
              <CopyIcon fontSize="small" />
            </IconButton>
          </Box>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              bgcolor: 'grey.50',
              fontFamily: 'monospace',
              fontSize: '0.875rem',
              mb: 2,
            }}
          >
            {dataset.title}. {dataset.authors?.join(', ') || 'USGS'}. {dataset.year || ''}.{' '}
            {dataset.doi || 'No DOI available'}.
          </Paper>
          <CitationExport
            citation={{
              title: dataset.title,
              authors: dataset.authors || ['USGS'],
              publicationDate: dataset.year || new Date().toISOString(),
              doi: dataset.doi,
              publisher: 'USGS',
              url: dataset.access_url,
              formatted: `${dataset.title}. ${dataset.authors?.join(', ') || 'USGS'}. ${dataset.year || ''}.`,
            }}
          />
        </TabPanel>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="outlined" startIcon={<CompareIcon />}>
          Add to Compare
        </Button>
        <Button variant="contained" startIcon={<DownloadIcon />}>
          Download
        </Button>
      </DialogActions>

      {/* Citation Export Dialog */}
      <CitationExport
        citation={{
          title: dataset.title,
          authors: dataset.authors || ['USGS'],
          publicationDate: dataset.year || new Date().toISOString(),
          doi: dataset.doi,
          publisher: 'USGS',
          url: dataset.access_url,
          formatted: `${dataset.title}. ${dataset.authors?.join(', ') || 'USGS'}. ${dataset.year || ''}.`,
        }}
      />
    </Dialog>
  );
};
