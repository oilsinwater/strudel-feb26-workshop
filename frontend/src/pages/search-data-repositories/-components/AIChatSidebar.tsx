import SendIcon from '@mui/icons-material/Send';
import {
  Box,
  Chip,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
  Alert,
  Collapse,
  CircularProgress,
} from '@mui/material';
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FilterSuggestion, AIServiceStatus } from '../../../types/ai-search.types';
import { ConfidenceBadge } from './ConfidenceBadge';

interface AIChatSidebarProps {
  /** Chat messages */
  messages: ChatMessage[];
  /** Current service status */
  serviceStatus: AIServiceStatus;
  /** Whether a response is being generated */
  isGenerating: boolean;
  /** Callback when user submits a query */
  onQuerySubmit: (query: string) => void;
  /** Callback when filter suggestion is clicked */
  onFilterClick: (filter: FilterSuggestion) => void;
  /** Callback when chat is cleared */
  onClearChat: () => void;
}

/**
 * AI Chat Sidebar - Persistent conversation panel for AI-enhanced search.
 * Part of Version A linear flow with conversation sidebar layout.
 */
export const AIChatSidebar: React.FC<AIChatSidebarProps> = ({
  messages,
  serviceStatus,
  isGenerating,
  onQuerySubmit,
  onFilterClick,
  onClearChat,
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onQuerySubmit(inputValue.trim());
      setInputValue('');
    }
  };

  const getStatusColor = (status: AIServiceStatus) => {
    switch (status) {
      case 'available':
        return 'success';
      case 'degraded':
        return 'warning';
      case 'unavailable':
        return 'error';
    }
  };

  const getStatusLabel = (status: AIServiceStatus) => {
    switch (status) {
      case 'available':
        return 'AI Services Online';
      case 'degraded':
        return 'AI Services Limited';
      case 'unavailable':
        return 'AI Services Offline';
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderLeft: 1,
        borderColor: 'divider',
      }}
      role="complementary"
      aria-label="AI Assistant Chat"
    >
      {/* Header */}
      <Box
        sx={{
          padding: 2,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" component="h2">
            AI Assistant
          </Typography>
          <Chip
            size="small"
            color={getStatusColor(serviceStatus)}
            label={getStatusLabel(serviceStatus)}
            aria-label={`AI Status: ${getStatusLabel(serviceStatus)}`}
          />
        </Stack>
      </Box>

      {/* Service Status Alert */}
      {serviceStatus !== 'available' && (
        <Collapse in>
          <Alert
            severity={serviceStatus === 'unavailable' ? 'warning' : 'info'}
            sx={{ borderRadius: 0 }}
          >
            {serviceStatus === 'unavailable'
              ? 'AI features unavailable. Showing results from standard search.'
              : 'AI features limited. Some suggestions may be delayed.'}
          </Alert>
        </Collapse>
      )}

      {/* Messages Area */}
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          padding: 2,
          bgcolor: 'grey.50',
        }}
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.length === 0 && !isGenerating && (
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              color: 'text.secondary',
            }}
          >
            <Typography variant="body2" sx={{ mb: 2 }}>
              Ask me to help find datasets
            </Typography>
            <Stack spacing={1} alignItems="center">
              <Chip
                label="groundwater quality data"
                onClick={() => onQuerySubmit('groundwater quality data')}
                size="small"
              />
              <Chip
                label="fire history in China"
                onClick={() => onQuerySubmit('fire history in China')}
                size="small"
              />
              <Chip
                label="flood inundation data"
                onClick={() => onQuerySubmit('flood inundation data')}
                size="small"
              />
            </Stack>
          </Box>
        )}

        {messages.map((message) => (
          <Box
            key={message.id}
            sx={{
              mb: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: message.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <Paper
              elevation={0}
              sx={{
                padding: 1.5,
                maxWidth: '85%',
                bgcolor: message.role === 'user' ? 'primary.main' : 'background.paper',
                color: message.role === 'user' ? 'primary.contrastText' : 'text.primary',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2">{message.content}</Typography>
            </Paper>

            {/* AI Confidence Badge */}
            {message.role === 'ai' && message.content && (
              <Box sx={{ mt: 0.5, ml: 1 }}>
                <ConfidenceBadge
                  confidence="high"
                  size="small"
                  showLabel={false}
                />
              </Box>
            )}

            {/* Filter Suggestions */}
            {message.role === 'ai' && message.suggestedFilters && message.suggestedFilters.length > 0 && (
              <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                <Typography variant="caption" sx={{ mr: 0.5 }}>
                  Suggested filters:
                </Typography>
                {message.suggestedFilters.map((filter: FilterSuggestion, idx: number) => (
                  <Chip
                    key={idx}
                    label={`${filter.field}: ${Array.isArray(filter.value) ? filter.value.join(', ') : filter.value}`}
                    size="small"
                    variant="outlined"
                    onClick={() => onFilterClick(filter)}
                    aria-label={`Apply filter: ${filter.field} = ${filter.value}`}
                  />
                ))}
              </Box>
            )}

            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
              {new Date(message.timestamp).toLocaleTimeString()}
            </Typography>
          </Box>
        ))}

        {isGenerating && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CircularProgress size={16} />
            <Typography variant="body2" color="text.secondary">
              AI is thinking...
            </Typography>
          </Box>
        )}

        <div ref={messagesEndRef} />
      </Box>

      {/* Input Area */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          padding: 2,
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Stack direction="row" spacing={1}>
          <TextField
            fullWidth
            size="small"
            placeholder="Ask about datasets..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            aria-label="Chat input"
            disabled={serviceStatus === 'unavailable'}
          />
          <IconButton
            type="submit"
            color="primary"
            disabled={!inputValue.trim() || serviceStatus === 'unavailable'}
            aria-label="Send message"
          >
            <SendIcon />
          </IconButton>
        </Stack>
      </Box>
    </Paper>
  );
};
