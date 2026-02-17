import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Alert,
  Stepper,
  Step,
  StepLabel,
  IconButton,
} from '@mui/material';
import {
  Close as CloseIcon,
  Download as DownloadIcon,
  PictureAsPdf as PdfIcon,
  TableChart as CsvIcon,
  Code as JsonIcon,
  FormatQuote as CitationIcon,
  Description as DocIcon,
} from '@mui/icons-material';
import { AISummary } from '../../../types/ai-search.types';

interface ExportReportProps {
  open: boolean;
  onClose: () => void;
  datasets: any[];
  aiSummary?: AISummary;
}

type ExportFormat = 'pdf' | 'csv' | 'json' | 'citation';

export const ExportReport: React.FC<ExportReportProps> = ({
  open,
  onClose,
  datasets,
  aiSummary,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [format, setFormat] = useState<ExportFormat>('pdf');
  const [reportTitle, setReportTitle] = useState('Dataset Research Report');
  const [includeAISummary, setIncludeAISummary] = useState(true);
  const [includeMetadata, setIncludeMetadata] = useState(true);
  const [includeCitations, setIncludeCitations] = useState(true);
  const [customNotes, setCustomNotes] = useState('');

  const steps = ['Select Format', 'Customize Content', 'Review & Export'];

  const handleExport = () => {
    // In a real app, this would generate and download the report
    console.log('Exporting report:', {
      format,
      title: reportTitle,
      includeAISummary,
      includeMetadata,
      includeCitations,
      customNotes,
      datasetCount: datasets.length,
    });

    // Simulate download
    const content = {
      title: reportTitle,
      date: new Date().toISOString(),
      datasets: datasets.map((d) => ({
        id: d.id,
        title: d.title,
        category: d.category,
        summary: d.summary,
      })),
      aiSummary: includeAISummary ? aiSummary : null,
      customNotes,
    };

    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportTitle.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);

    onClose();
  };

  const formatOptions: { value: ExportFormat; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: 'pdf',
      label: 'PDF Report',
      icon: <PdfIcon fontSize="large" />,
      description: 'Formatted PDF document with tables and citations',
    },
    {
      value: 'csv',
      label: 'CSV',
      icon: <CsvIcon fontSize="large" />,
      description: 'Spreadsheet format for data analysis',
    },
    {
      value: 'json',
      label: 'JSON',
      icon: <JsonIcon fontSize="large" />,
      description: 'Structured data format for developers',
    },
    {
      value: 'citation',
      label: 'Citations',
      icon: <CitationIcon fontSize="large" />,
      description: 'Formatted citation list (APA, MLA, Chicago)',
    },
  ];

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2, mt: 2 }}>
            {formatOptions.map((option) => (
              <Paper
                key={option.value}
                elevation={format === option.value ? 3 : 1}
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  border: format === option.value ? 2 : 1,
                  borderColor: format === option.value ? 'primary.main' : 'divider',
                  bgcolor: format === option.value ? 'primary.50' : 'background.paper',
                }}
                onClick={() => setFormat(option.value)}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  {option.icon}
                  <Typography variant="subtitle1" fontWeight="medium">
                    {option.label}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {option.description}
                </Typography>
              </Paper>
            ))}
          </Box>
        );

      case 1:
        return (
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Report Title"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              sx={{ mb: 3 }}
            />

            <Typography variant="subtitle2" gutterBottom>
              Include in Report
            </Typography>

            <List>
              <ListItem>
                <FormControlLabel
                  control={
                    <Checkbox checked={includeAISummary} onChange={(e) => setIncludeAISummary(e.target.checked)} />
                  }
                  label="AI-Generated Summary"
                />
              </ListItem>
              <ListItem>
                <FormControlLabel
                  control={
                    <Checkbox checked={includeMetadata} onChange={(e) => setIncludeMetadata(e.target.checked)} />
                  }
                  label="Dataset Metadata"
                />
              </ListItem>
              <ListItem>
                <FormControlLabel
                  control={
                    <Checkbox checked={includeCitations} onChange={(e) => setIncludeCitations(e.target.checked)} />
                  }
                  label="Formatted Citations"
                />
              </ListItem>
            </List>

            <Divider sx={{ my: 2 }} />

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Additional Notes"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Add your research notes or project context..."
            />
          </Box>
        );

      case 2:
        return (
          <Box sx={{ mt: 2 }}>
            <Alert severity="info" sx={{ mb: 2 }}>
              Review your export settings before generating the report.
            </Alert>

            <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50', mb: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                Export Summary
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText primary="Format" secondary={formatOptions.find((f) => f.value === format)?.label} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Title" secondary={reportTitle} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Datasets" secondary={`${datasets.length} selected`} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="AI Summary" secondary={includeAISummary ? 'Included' : 'Excluded'} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Citations" secondary={includeCitations ? 'Included' : 'Excluded'} />
                </ListItem>
              </List>
            </Paper>

            {aiSummary && includeAISummary && (
              <Paper elevation={0} sx={{ p: 2, borderLeft: 4, borderColor: 'primary.main' }}>
                <Typography variant="subtitle2" gutterBottom>
                  AI Summary Preview
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {aiSummary.text}
                </Typography>
              </Paper>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DocIcon color="primary" />
            <Typography variant="h6">Export Report</Typography>
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {renderStepContent()}
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
          disabled={activeStep === 0}
        >
          Back
        </Button>
        <Box sx={{ flex: 1 }} />
        <Button onClick={onClose}>Cancel</Button>
        {activeStep < steps.length - 1 ? (
          <Button variant="contained" onClick={() => setActiveStep((prev) => prev + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="contained" startIcon={<DownloadIcon />} onClick={handleExport}>
            Export Report
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};
