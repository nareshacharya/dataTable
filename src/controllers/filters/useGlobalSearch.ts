/**
 * Global Search Controller
 * 
 * Provides comprehensive global search functionality across all table columns
 * with debouncing, highlighting, search history, and advanced search features.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ColumnFiltersState } from '../../models/table';
import { Ingredient } from '../../models/ingredient';
import { useLocalStorage } from '../useLocalStorage';

// Search configuration
export interface SearchConfig {
  debounceMs?: number;
  minSearchLength?: number;
  maxSearchHistory?: number;
  enableHighlighting?: boolean;
  enableFuzzySearch?: boolean;
  caseSensitive?: boolean;
  searchFields?: string[];
  excludeFields?: string[];
}

// Search result interface
export interface SearchResult<T = any> {
  item: T;
  score: number;
  matches: Array<{
    field: string;
    value: string;
    highlightedValue: string;
    matchType: 'exact' | 'partial' | 'fuzzy';
  }>;
}

// Search history item
export interface SearchHistoryItem {
  query: string;
  timestamp: number;
  resultCount: number;
}

// Global search state
export interface GlobalSearchState {
  query: string;
  isSearching: boolean;
  results: SearchResult[];
  totalResults: number;
  searchHistory: SearchHistoryItem[];
  suggestions: string[];
  lastSearchTime: number;
}

// Default search configuration
const defaultSearchConfig: SearchConfig = {
  debounceMs: 300,
  minSearchLength: 2,
  maxSearchHistory: 10,
  enableHighlighting: true,
  enableFuzzySearch: true,
  caseSensitive: false,
  searchFields: [],
  excludeFields: [],
};

export const useGlobalSearch = <T = Ingredient>(
  data: T[],
  config: SearchConfig = {}
) => {
  const searchConfig = { ...defaultSearchConfig, ...config };
  
  // State
  const [searchState, setSearchState] = useState<GlobalSearchState>({
    query: '',
    isSearching: false,
    results: [],
    totalResults: 0,
    searchHistory: [],
    suggestions: [],
    lastSearchTime: 0,
  });

  // Local storage for search history
  const { value: searchHistory, setValue: setSearchHistory } = useLocalStorage<SearchHistoryItem[]>(
    'global-search-history',
    [],
    { version: '1.0.0' }
  );

  // Debounced search function
  const debouncedSearch = useCallback(
    (query: string, searchData: T[]) => {
      if (query.length < searchConfig.minSearchLength!) {
        setSearchState(prev => ({
          ...prev,
          query,
          results: [],
          totalResults: 0,
          isSearching: false,
        }));
        return;
      }

      setSearchState(prev => ({ ...prev, isSearching: true }));

      // Perform search
      const results = performSearch(query, searchData, searchConfig);
      
      setSearchState(prev => ({
        ...prev,
        query,
        results,
        totalResults: results.length,
        isSearching: false,
        lastSearchTime: Date.now(),
      }));

      // Update search history
      if (query.trim()) {
        const historyItem: SearchHistoryItem = {
          query: query.trim(),
          timestamp: Date.now(),
          resultCount: results.length,
        };

        const newHistory = [historyItem, ...searchHistory.filter(item => item.query !== query.trim())]
          .slice(0, searchConfig.maxSearchHistory!);
        
        setSearchHistory(newHistory);
      }
    },
    [searchConfig, searchHistory, setSearchHistory]
  );

  // Search function with debouncing
  const search = useCallback(
    (query: string) => {
      debouncedSearch(query, data);
    },
    [debouncedSearch, data]
  );

  // Clear search
  const clearSearch = useCallback(() => {
    setSearchState(prev => ({
      ...prev,
      query: '',
      results: [],
      totalResults: 0,
      isSearching: false,
    }));
  }, []);

  // Get search suggestions based on history and data
  const getSuggestions = useCallback(
    (query: string): string[] => {
      if (query.length < searchConfig.minSearchLength!) {
        return searchHistory.slice(0, 5).map(item => item.query);
      }

      const suggestions: string[] = [];
      
      // Add matching history items
      const matchingHistory = searchHistory
        .filter(item => item.query.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 3)
        .map(item => item.query);
      
      suggestions.push(...matchingHistory);

      // Add matching field values from data
      const fieldValues = extractFieldValues(data, searchConfig.searchFields || []);
      const matchingValues = fieldValues
        .filter(value => value.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5);
      
      suggestions.push(...matchingValues);

      return [...new Set(suggestions)].slice(0, 8);
    },
    [data, searchConfig, searchHistory]
  );

  // Update suggestions when query changes
  useEffect(() => {
    const suggestions = getSuggestions(searchState.query);
    setSearchState(prev => ({ ...prev, suggestions }));
  }, [searchState.query, getSuggestions]);

  // Get TanStack Table global filter value
  const getGlobalFilterValue = useCallback(() => {
    return searchState.query;
  }, [searchState.query]);

  // Set TanStack Table global filter value
  const setGlobalFilterValue = useCallback(
    (value: string) => {
      search(value);
    },
    [search]
  );

  // Get filtered data for TanStack Table
  const getFilteredData = useCallback(() => {
    if (!searchState.query || searchState.query.length < searchConfig.minSearchLength!) {
      return data;
    }
    return searchState.results.map(result => result.item);
  }, [data, searchState.query, searchState.results, searchConfig.minSearchLength]);

  // Clear search history
  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
  }, [setSearchHistory]);

  // Export search results
  const exportSearchResults = useCallback(() => {
    const exportData = {
      query: searchState.query,
      timestamp: searchState.lastSearchTime,
      totalResults: searchState.totalResults,
      results: searchState.results.map(result => ({
        item: result.item,
        score: result.score,
        matches: result.matches,
      })),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `search-results-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [searchState]);

  return {
    // State
    query: searchState.query,
    isSearching: searchState.isSearching,
    results: searchState.results,
    totalResults: searchState.totalResults,
    searchHistory: searchHistory,
    suggestions: searchState.suggestions,
    lastSearchTime: searchState.lastSearchTime,

    // Actions
    search,
    clearSearch,
    clearSearchHistory,
    exportSearchResults,

    // TanStack Table integration
    getGlobalFilterValue,
    setGlobalFilterValue,
    getFilteredData,

    // Utilities
    getSuggestions,
  };
};

// Perform search across data
function performSearch<T>(
  query: string,
  data: T[],
  config: SearchConfig
): SearchResult<T>[] {
  const results: SearchResult<T>[] = [];
  const normalizedQuery = config.caseSensitive ? query : query.toLowerCase();

  for (const item of data) {
    const matches: SearchResult<T>['matches'] = [];
    let totalScore = 0;

    // Get searchable fields
    const searchableFields = getSearchableFields(item, config);
    
    for (const field of searchableFields) {
      const value = getFieldValue(item, field);
      if (!value) continue;

      const normalizedValue = config.caseSensitive ? String(value) : String(value).toLowerCase();
      
      // Check for exact match
      if (normalizedValue === normalizedQuery) {
        matches.push({
          field,
          value: String(value),
          highlightedValue: highlightText(String(value), query, config),
          matchType: 'exact',
        });
        totalScore += 100;
      }
      // Check for starts with
      else if (normalizedValue.startsWith(normalizedQuery)) {
        matches.push({
          field,
          value: String(value),
          highlightedValue: highlightText(String(value), query, config),
          matchType: 'partial',
        });
        totalScore += 80;
      }
      // Check for contains
      else if (normalizedValue.includes(normalizedQuery)) {
        matches.push({
          field,
          value: String(value),
          highlightedValue: highlightText(String(value), query, config),
          matchType: 'partial',
        });
        totalScore += 60;
      }
      // Check for fuzzy match
      else if (config.enableFuzzySearch && fuzzyMatch(normalizedValue, normalizedQuery)) {
        matches.push({
          field,
          value: String(value),
          highlightedValue: highlightText(String(value), query, config),
          matchType: 'fuzzy',
        });
        totalScore += 30;
      }
    }

    if (matches.length > 0) {
      results.push({
        item,
        score: totalScore / matches.length, // Average score
        matches,
      });
    }
  }

  // Sort by score (highest first)
  return results.sort((a, b) => b.score - a.score);
}

// Get searchable fields from item
function getSearchableFields<T>(item: T, config: SearchConfig): string[] {
  if (config.searchFields && config.searchFields.length > 0) {
    return config.searchFields;
  }

  const fields: string[] = [];
  const excludeFields = config.excludeFields || [];

  function extractFields(obj: any, prefix = ''): void {
    for (const [key, value] of Object.entries(obj)) {
      const fieldPath = prefix ? `${prefix}.${key}` : key;
      
      if (excludeFields.includes(fieldPath)) {
        continue;
      }

      if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
        extractFields(value, fieldPath);
      } else if (value !== null && value !== undefined) {
        fields.push(fieldPath);
      }
    }
  }

  extractFields(item);
  return fields;
}

// Get field value from nested object
function getFieldValue<T>(item: T, fieldPath: string): any {
  const keys = fieldPath.split('.');
  let value: any = item;

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return null;
    }
  }

  return value;
}

// Highlight matching text
function highlightText(text: string, query: string, config: SearchConfig): string {
  if (!config.enableHighlighting) {
    return text;
  }

  const normalizedText = config.caseSensitive ? text : text.toLowerCase();
  const normalizedQuery = config.caseSensitive ? query : query.toLowerCase();
  
  const index = normalizedText.indexOf(normalizedQuery);
  if (index === -1) {
    return text;
  }

  const before = text.substring(0, index);
  const match = text.substring(index, index + query.length);
  const after = text.substring(index + query.length);

  return `${before}<mark class="bg-yellow-200 px-1 rounded">${match}</mark>${after}`;
}

// Simple fuzzy matching
function fuzzyMatch(text: string, query: string): boolean {
  if (query.length === 0) return true;
  if (query.length > text.length) return false;

  let queryIndex = 0;
  for (let i = 0; i < text.length && queryIndex < query.length; i++) {
    if (text[i] === query[queryIndex]) {
      queryIndex++;
    }
  }

  return queryIndex === query.length;
}

// Extract unique field values for suggestions
function extractFieldValues<T>(data: T[], fields: string[]): string[] {
  const values = new Set<string>();
  
  for (const item of data) {
    for (const field of fields) {
      const value = getFieldValue(item, field);
      if (value && typeof value === 'string' && value.trim()) {
        values.add(value.trim());
      }
    }
  }

  return Array.from(values).sort();
}

// Export types
export type {
  SearchConfig,
  SearchResult,
  SearchHistoryItem,
  GlobalSearchState,
};

