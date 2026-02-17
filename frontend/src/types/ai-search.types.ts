/**
 * Types for AI-enhanced search components
 */

/** Confidence level for AI-generated content */
export type ConfidenceLevel = 'high' | 'medium' | 'low';

/** Trust indicator type */
export type TrustIndicatorType = 'verified' | 'peer-reviewed' | 'government' | 'community';

/** AI-generated summary with metadata */
export interface AISummary {
  /** The generated summary text */
  text: string;
  /** Confidence level of the summary */
  confidence: ConfidenceLevel;
  /** Fields/topics highlighted in the summary */
  highlightedAttributes: string[];
  /** When the summary was generated */
  generatedAt: string;
}

/** Trust indicator for datasets */
export interface TrustIndicator {
  /** Type of trust indicator */
  type: TrustIndicatorType;
  /** Display label */
  label: string;
  /** Description of what this indicator means */
  description: string;
}

/** Chat message in the AI conversation */
export interface ChatMessage {
  /** Unique message ID */
  id: string;
  /** Message content */
  content: string;
  /** Whether this is a user or AI message */
  role: 'user' | 'ai';
  /** Timestamp */
  timestamp: string;
  /** Associated query filters (for AI responses) */
  suggestedFilters?: FilterSuggestion[];
  /** Dataset suggestions (for AI responses) */
  suggestedDatasets?: number[];
}

/** Filter suggestion from AI */
export interface FilterSuggestion {
  /** Filter field name */
  field: string;
  /** Suggested value */
  value: string | number | string[];
  /** Reason for the suggestion */
  reason: string;
}

/** Citation format options */
export type CitationFormat = 'apa' | 'mla' | 'chicago' | 'bibtex';

/** Exportable citation */
export interface Citation {
  /** Original dataset title */
  title: string;
  /** Authors/originators */
  authors: string[];
  /** Publication date */
  publicationDate: string;
  /** DOI if available */
  doi?: string;
  /** Publisher/distributor */
  publisher: string;
  /** Access URL */
  url?: string;
  /** Formatted citation string */
  formatted: string;
}

/** AI service status */
export type AIServiceStatus = 'available' | 'degraded' | 'unavailable';

/** AI query response */
export interface AIQueryResponse {
  /** The AI's response message */
  message: string;
  /** Suggested filters to apply */
  suggestedFilters: FilterSuggestion[];
  /** Dataset suggestions (IDs) */
  suggestedDatasets?: number[];
  /** AI-generated summary of matching datasets */
  summary: AISummary;
  /** Confidence level for the overall response */
  confidence: ConfidenceLevel;
  /** Service status at time of query */
  serviceStatus: AIServiceStatus;
}

/** Offline/partial result state */
export interface PartialResultState {
  /** Whether we're in offline mode */
  isOffline: boolean;
  /** Number of results shown */
  resultCount: number;
  /** Total available results (may be limited) */
  totalAvailable?: number;
  /** Message explaining the limitation */
  message: string;
  /** Fallback filters being used */
  fallbackFilters?: Record<string, string>;
}
