import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Divider,
  IconButton,
  TextField,
  InputAdornment,
  Alert,
} from '@mui/material';
import {
  Close as CloseIcon,
  Lightbulb as LightbulbIcon,
  Search as SearchIcon,
  AutoFixHigh as AutoFixIcon,
  Psychology as PsychologyIcon,
  TrendingUp as TrendingUpIcon,
  ArrowForward as ArrowForwardIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { FilterSuggestion } from '../../../types/ai-search.types';

interface RefinementSuggestionsProps {
  open: boolean;
  onClose: () => void;
  suggestions: {
    relatedSearches: string[];
    filterSuggestions: FilterSuggestion[];
    pivots: string[];
  };
  onApplyFilter: (filter: FilterSuggestion) => void;
  onSearchRelated: (query: string) => void;
}

export const RefinementSuggestions: React.FC<RefinementSuggestionsProps> = ({
  open,
  onClose,
  suggestions,
  onApplyFilter,
  onSearchRelated,
}) => {
  const [customQuery, setCustomQuery] = useState('');

  const { relatedSearches, filterSuggestions, pivots } = suggestions;

  const handleSearch = () => {
    if (customQuery.trim()) {
      onSearchRelated(customQuery);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PsychologyIcon color="primary" />
            <Typography variant="h6">AI Suggestions</Typography>
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Alert severity="info" sx={{ mb: 2 }}>
          Based on your search, here are some ways to refine or expand your results.
        </Alert>

        {/* Related Searches */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <SearchIcon fontSize="small" />
            Related Searches
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {relatedSearches.map((search, idx) => (
              <Chip
                key={idx}
                label={search}
                onClick={() => onSearchRelated(search)}
                clickable
                variant="outlined"
                icon={<ArrowForwardIcon />}
              />
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Suggested Filters */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AutoFixIcon fontSize="small" />
            Suggested Filters
          </Typography>
          <List dense>
            {filterSuggestions.map((filter, idx) => (
              <ListItem key={idx} disablePadding>
                <ListItemButton onClick={() => onApplyFilter(filter)}>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <AddIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={`Filter by ${filter.field}`}
                    secondary={String(filter.value)}
                  />
                  <Chip label="Apply" size="small" color="primary" />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Search Pivots */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <TrendingUpIcon fontSize="small" />
            Explore Related Topics
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {pivots.map((pivot, idx) => (
              <Chip
                key={idx}
                label={pivot}
                onClick={() => onSearchRelated(pivot)}
                clickable
                color="secondary"
                variant="outlined"
              />
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Custom Query */}
        <Box>
          <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LightbulbIcon fontSize="small" />
            Refine Your Query
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Type a new search query..."
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Button variant="contained" size="small" onClick={handleSearch}>
                    Search
                  </Button>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained" onClick={onClose}>
          Apply All Suggestions
        </Button>
      </DialogActions>
    </Dialog>
  );
};
