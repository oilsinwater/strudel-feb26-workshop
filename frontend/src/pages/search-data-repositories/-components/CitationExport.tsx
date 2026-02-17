import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Paper,
} from '@mui/material';
import React, { useState } from 'react';
import ContentCopy from '@mui/icons-material/ContentCopy';
import Download from '@mui/icons-material/Download';
import { Citation, CitationFormat } from '../../../types/ai-search.types';

interface CitationExportProps {
  /** Citation data to export */
  citation: Citation;
  /** Button variant */
  buttonVariant?: 'text' | 'outlined' | 'contained';
  /** Button size */
  buttonSize?: 'small' | 'medium' | 'large';
}

/**
 * Citation Export - Component for generating and exporting citations in multiple formats.
 * Supports APA, MLA, Chicago, and BibTeX formats for scientific use cases.
 */
export const CitationExport: React.FC<CitationExportProps> = ({
  citation,
  buttonVariant = 'text',
  buttonSize = 'small',
}) => {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<CitationFormat>('apa');
  const [copied, setCopied] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const formatCitation = (fmt: CitationFormat): string => {
    const { title, authors, publicationDate, doi, publisher, url } = citation;
    const year = publicationDate ? new Date(publicationDate).getFullYear() : 'n.d.';

    switch (fmt) {
      case 'apa':
        return `${authors.join(', ')}. (${year}). ${title}. ${publisher}. ${doi ? `https://doi.org/${doi}` : url || ''}`;

      case 'mla':
        return `${authors.join(', ')}. "${title}." ${publisher}, ${year}. ${doi ? `doi:${doi}` : url || ''}`;

      case 'chicago':
        return `${authors.join(', ')}. "${title}." ${publisher}, ${year}. ${doi ? `https://doi.org/${doi}` : url || ''}`;

      case 'bibtex':
        return `@misc{${authors[0]?.split(' ').pop() || 'unknown'}${year},
  title = {${title}},
  author = {${authors.join(' and ')}},
  year = {${year}},
  publisher = {${publisher}},
  ${doi ? `doi = {${doi}},` : ''}
  url = {${url || ''}}
}`;

      default:
        return citation.formatted;
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formatCitation(format));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const content = formatCitation(format);
    const blob = new Blob([content], { type: 'text/plain' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = `citation-${format}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);
  };

  const formattedCitation = formatCitation(format);

  return (
    <>
      <Button
        variant={buttonVariant}
        size={buttonSize}
        onClick={handleOpen}
        aria-label="Export citation"
      >
        Export Citation
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Export Citation</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <FormControl fullWidth size="small">
              <InputLabel id="citation-format-label">Format</InputLabel>
              <Select
                labelId="citation-format-label"
                value={format}
                label="Format"
                onChange={(e) => setFormat(e.target.value as CitationFormat)}
              >
                <MenuItem value="apa">APA (7th Edition)</MenuItem>
                <MenuItem value="mla">MLA (9th Edition)</MenuItem>
                <MenuItem value="chicago">Chicago</MenuItem>
                <MenuItem value="bibtex">BibTeX</MenuItem>
              </Select>
            </FormControl>

            <Paper
              variant="outlined"
              sx={{
                p: 2,
                bgcolor: 'grey.50',
                position: 'relative',
              }}
            >
              <Typography
                variant="body2"
                component="pre"
                sx={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  fontFamily: 'inherit',
                }}
              >
                {formattedCitation}
              </Typography>

              <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                <Tooltip title={copied ? 'Copied!' : 'Copy to clipboard'}>
                  <IconButton size="small" onClick={handleCopy}>
                    <ContentCopy fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download">
                  <IconButton size="small" onClick={handleDownload}>
                    <Download fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Paper>

            {citation.doi && (
              <Typography variant="caption" color="text.secondary">
                DOI: {citation.doi}
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

/**
 * Inline citation component for displaying within cards or previews.
 */
export const InlineCitation: React.FC<{ citation: Citation }> = ({ citation }) => {
  const [showExport, setShowExport] = useState(false);

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
      }}
      onMouseEnter={() => setShowExport(true)}
      onMouseLeave={() => setShowExport(false)}
    >
      <Typography
        variant="body2"
        sx={{
          fontStyle: 'italic',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {citation.formatted}
      </Typography>
      <Box sx={{ opacity: showExport ? 1 : 0, transition: 'opacity 0.2s' }}>
        <CitationExport citation={citation} buttonVariant="text" buttonSize="small" />
      </Box>
    </Box>
  );
};
