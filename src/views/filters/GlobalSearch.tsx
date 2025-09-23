/**
 * Global Search Component
 * 
 * Provides a search input with advanced features like search suggestions,
 * search history, and real-time search results highlighting.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useGlobalSearch } from '../../controllers/filters/useGlobalSearch';

// Global search props
export interface GlobalSearchProps {
  data: any[];
  onSearchChange?: (query: string) => void;
  onResultsChange?: (results: any[]) => void;
  placeholder?: string;
  className?: string;
  showSuggestions?: boolean;
  showHistory?: boolean;
  showClearButton?: boolean;
  showResultsCount?: boolean;
  debounceMs?: number;
  minSearchLength?: number;
  maxSuggestions?: number;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  data,
  onSearchChange,
  onResultsChange,
  placeholder = 'Search across all columns...',
  className,
  showSuggestions = true,
  showHistory = true,
  showClearButton = true,
  showResultsCount = true,
  debounceMs = 300,
  minSearchLength = 2,
  maxSuggestions = 8,
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [inputValue, setInputValue] = useState('');
  
  // Refs
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Global search hook
  const globalSearch = useGlobalSearch(data, {
    debounceMs,
    minSearchLength,
    maxSearchHistory: 10,
    enableHighlighting: true,
    enableFuzzySearch: true,
    caseSensitive: false,
  });

  // Update input value when search query changes
  useEffect(() => {
    setInputValue(globalSearch.query);
  }, [globalSearch.query]);

  // Notify parent components of changes
  useEffect(() => {
    onSearchChange?.(globalSearch.query);
  }, [globalSearch.query, onSearchChange]);

  useEffect(() => {
    onResultsChange?.(globalSearch.results.map(r => r.item));
  }, [globalSearch.results, onResultsChange]);

  // Handle input change
  const handleInputChange = useCallback(
    (value: string) => {
      setInputValue(value);
      globalSearch.search(value);
      setSelectedIndex(-1);
    },
    [globalSearch]
  );

  // Handle input focus
  const handleInputFocus = useCallback(() => {
    setIsOpen(true);
  }, []);

  // Handle input blur
  const handleInputBlur = useCallback(() => {
    // Delay closing to allow for suggestion clicks
    setTimeout(() => {
      setIsOpen(false);
      setSelectedIndex(-1);
    }, 150);
  }, []);

  // Handle key down
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!isOpen || globalSearch.suggestions.length === 0) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setSelectedIndex(prev => 
            prev < globalSearch.suggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          event.preventDefault();
          setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
          break;
        case 'Enter':
          event.preventDefault();
          if (selectedIndex >= 0) {
            const suggestion = globalSearch.suggestions[selectedIndex];
            handleInputChange(suggestion);
            setIsOpen(false);
            inputRef.current?.blur();
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setSelectedIndex(-1);
          inputRef.current?.blur();
          break;
      }
    },
    [isOpen, globalSearch.suggestions, selectedIndex, handleInputChange]
  );

  // Handle suggestion click
  const handleSuggestionClick = useCallback(
    (suggestion: string) => {
      handleInputChange(suggestion);
      setIsOpen(false);
      inputRef.current?.blur();
    },
    [handleInputChange]
  );

  // Handle clear search
  const handleClearSearch = useCallback(() => {
    globalSearch.clearSearch();
    setInputValue('');
    setIsOpen(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  }, [globalSearch]);

  // Handle history item click
  const handleHistoryClick = useCallback(
    (query: string) => {
      handleInputChange(query);
      setIsOpen(false);
    },
    [handleInputChange]
  );

  // Clear search history
  const handleClearHistory = useCallback(() => {
    globalSearch.clearSearchHistory();
  }, [globalSearch]);

  // Get suggestions to display
  const getSuggestionsToDisplay = useCallback(() => {
    if (!showSuggestions || !isOpen) return [];
    
    const suggestions = globalSearch.suggestions.slice(0, maxSuggestions);
    return suggestions;
  }, [showSuggestions, isOpen, globalSearch.suggestions, maxSuggestions]);

  // Get history to display
  const getHistoryToDisplay = useCallback(() => {
    if (!showHistory || !isOpen || globalSearch.query.length >= minSearchLength) return [];
    
    return globalSearch.searchHistory.slice(0, 5);
  }, [showHistory, isOpen, globalSearch.query, minSearchLength, globalSearch.searchHistory]);

  const suggestionsToDisplay = getSuggestionsToDisplay();
  const historyToDisplay = getHistoryToDisplay();
  const hasSuggestions = suggestionsToDisplay.length > 0;
  const hasHistory = historyToDisplay.length > 0;
  const showDropdown = isOpen && (hasSuggestions || hasHistory);

  return (
    <div className={cn('relative', className)}>
      {/* Search Input */}
      <div className="relative">
        <Input
          ref={inputRef}
          type="search"
          value={inputValue}
          onValueChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          leftIcon={<Icon name="search" size="sm" />}
          rightIcon={
            showClearButton && inputValue ? (
              <Button
                variant="ghost"
                size="xs"
                onClick={handleClearSearch}
                className="p-0 h-auto"
                aria-label="Clear search"
              >
                <Icon name="x" size="sm" />
              </Button>
            ) : null
          }
          className="w-full"
        />

        {/* Search Status */}
        {globalSearch.isSearching && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full" />
          </div>
        )}
      </div>

      {/* Search Results Count */}
      {showResultsCount && globalSearch.query && (
        <div className="mt-1 text-sm text-gray-500">
          {globalSearch.totalResults} result{globalSearch.totalResults !== 1 ? 's' : ''} found
        </div>
      )}

      {/* Suggestions Dropdown */}
      {showDropdown && (
        <div
          ref={suggestionsRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto"
        >
          {/* Search Suggestions */}
          {hasSuggestions && (
            <div className="py-1">
              <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
                Suggestions
              </div>
              {suggestionsToDisplay.map((suggestion, index) => (
                <button
                  key={suggestion}
                  type="button"
                  className={cn(
                    'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                    selectedIndex === index && 'bg-blue-50 text-blue-700'
                  )}
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <div className="flex items-center">
                    <Icon name="search" size="sm" className="mr-2 text-gray-400" />
                    <span>{suggestion}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Search History */}
          {hasHistory && (
            <div className="py-1 border-t border-gray-100">
              <div className="flex items-center justify-between px-3 py-2">
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Recent Searches
                </div>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={handleClearHistory}
                  className="p-0 h-auto text-gray-400 hover:text-gray-600"
                  aria-label="Clear search history"
                >
                  <Icon name="trash" size="xs" />
                </Button>
              </div>
              {historyToDisplay.map((historyItem, index) => (
                <button
                  key={historyItem.query}
                  type="button"
                  className={cn(
                    'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                    selectedIndex === suggestionsToDisplay.length + index && 'bg-blue-50 text-blue-700'
                  )}
                  onClick={() => handleHistoryClick(historyItem.query)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Icon name="clock" size="sm" className="mr-2 text-gray-400" />
                      <span>{historyItem.query}</span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {historyItem.resultCount} result{historyItem.resultCount !== 1 ? 's' : ''}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* No Results */}
          {!hasSuggestions && !hasHistory && globalSearch.query.length >= minSearchLength && (
            <div className="px-3 py-4 text-center text-sm text-gray-500">
              No suggestions found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Search result highlight component
export interface SearchHighlightProps {
  text: string;
  query: string;
  className?: string;
}

export const SearchHighlight: React.FC<SearchHighlightProps> = ({
  text,
  query,
  className,
}) => {
  if (!query || !text) {
    return <span className={className}>{text}</span>;
  }

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMatch = regex.test(part);
        return isMatch ? (
          <mark key={index} className="bg-yellow-200 px-1 rounded">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
};

// Export types
export type { GlobalSearchProps, SearchHighlightProps };

