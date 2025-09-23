/**
 * Search Utility Functions
 * 
 * Utility functions for text matching, search highlighting, search indexing,
 * and search performance optimization.
 */

import { Ingredient } from '../models/ingredient';

// Search configuration
export interface SearchConfig {
  caseSensitive?: boolean;
  wholeWord?: boolean;
  fuzzy?: boolean;
  regex?: boolean;
  ignoreAccents?: boolean;
  normalizeWhitespace?: boolean;
  maxResults?: number;
  minScore?: number;
}

// Search result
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

// Search index entry
export interface SearchIndexEntry {
  id: string;
  text: string;
  fields: Record<string, string>;
  metadata: Record<string, any>;
}

// Default search configuration
const defaultSearchConfig: SearchConfig = {
  caseSensitive: false,
  wholeWord: false,
  fuzzy: true,
  regex: false,
  ignoreAccents: true,
  normalizeWhitespace: true,
  maxResults: 100,
  minScore: 0.1,
};

/**
 * Search across multiple fields in data
 */
export function searchData<T = Ingredient>(
  data: T[],
  query: string,
  fields: string[],
  config: SearchConfig = {}
): SearchResult<T>[] {
  const searchConfig = { ...defaultSearchConfig, ...config };
  
  if (!query || query.trim().length === 0) {
    return [];
  }

  const normalizedQuery = normalizeText(query, searchConfig);
  const results: SearchResult<T>[] = [];

  for (const item of data) {
    const matches: SearchResult<T>['matches'] = [];
    let totalScore = 0;

    for (const field of fields) {
      const value = getFieldValue(item, field);
      if (!value) continue;

      const normalizedValue = normalizeText(String(value), searchConfig);
      const matchResult = performTextMatch(normalizedValue, normalizedQuery, searchConfig);

      if (matchResult.matches) {
        matches.push({
          field,
          value: String(value),
          highlightedValue: highlightText(String(value), query, searchConfig),
          matchType: matchResult.matchType,
        });
        totalScore += matchResult.score;
      }
    }

    if (matches.length > 0) {
      const avgScore = totalScore / matches.length;
      if (avgScore >= searchConfig.minScore!) {
        results.push({
          item,
          score: avgScore,
          matches,
        });
      }
    }
  }

  // Sort by score (highest first)
  results.sort((a, b) => b.score - a.score);

  // Limit results
  return results.slice(0, searchConfig.maxResults);
}

/**
 * Perform text matching with different algorithms
 */
function performTextMatch(
  text: string,
  query: string,
  config: SearchConfig
): { matches: boolean; score: number; matchType: 'exact' | 'partial' | 'fuzzy' } {
  // Exact match
  if (text === query) {
    return { matches: true, score: 1.0, matchType: 'exact' };
  }

  // Starts with
  if (text.startsWith(query)) {
    return { matches: true, score: 0.8, matchType: 'partial' };
  }

  // Contains
  if (text.includes(query)) {
    return { matches: true, score: 0.6, matchType: 'partial' };
  }

  // Whole word match
  if (config.wholeWord) {
    const regex = new RegExp(`\\b${escapeRegex(query)}\\b`, config.caseSensitive ? 'g' : 'gi');
    if (regex.test(text)) {
      return { matches: true, score: 0.7, matchType: 'partial' };
    }
  }

  // Fuzzy match
  if (config.fuzzy && fuzzyMatch(text, query)) {
    return { matches: true, score: 0.4, matchType: 'fuzzy' };
  }

  // Regex match
  if (config.regex) {
    try {
      const regex = new RegExp(query, config.caseSensitive ? 'g' : 'gi');
      if (regex.test(text)) {
        return { matches: true, score: 0.5, matchType: 'partial' };
      }
    } catch {
      // Invalid regex, ignore
    }
  }

  return { matches: false, score: 0, matchType: 'partial' };
}

/**
 * Fuzzy matching algorithm
 */
function fuzzyMatch(text: string, query: string): boolean {
  if (!query) return true;
  if (query.length > text.length) return false;

  let queryIndex = 0;
  for (let i = 0; i < text.length && queryIndex < query.length; i++) {
    if (text[i] === query[queryIndex]) {
      queryIndex++;
    }
  }

  return queryIndex === query.length;
}

/**
 * Normalize text for search
 */
function normalizeText(text: string, config: SearchConfig): string {
  let normalized = text;

  if (!config.caseSensitive) {
    normalized = normalized.toLowerCase();
  }

  if (config.normalizeWhitespace) {
    normalized = normalized.replace(/\s+/g, ' ').trim();
  }

  if (config.ignoreAccents) {
    normalized = normalized.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  return normalized;
}

/**
 * Highlight matching text
 */
function highlightText(text: string, query: string, config: SearchConfig): string {
  if (!query) return text;

  const escapedQuery = escapeRegex(query);
  const regex = new RegExp(`(${escapedQuery})`, config.caseSensitive ? 'g' : 'gi');
  
  return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
}

/**
 * Escape regex special characters
 */
function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Get field value from nested object
 */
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

/**
 * Create search index for better performance
 */
export function createSearchIndex<T = Ingredient>(
  data: T[],
  fields: string[],
  config: SearchConfig = {}
): SearchIndexEntry[] {
  const searchConfig = { ...defaultSearchConfig, ...config };
  
  return data.map((item, index) => {
    const fields: Record<string, string> = {};
    let allText = '';

    fields.forEach(field => {
      const value = getFieldValue(item, field);
      if (value) {
        const text = String(value);
        fields[field] = text;
        allText += ` ${text}`;
      }
    });

    return {
      id: String(index),
      text: normalizeText(allText.trim(), searchConfig),
      fields,
      metadata: {
        originalIndex: index,
        fieldCount: Object.keys(fields).length,
      },
    };
  });
}

/**
 * Search using pre-built index
 */
export function searchIndex(
  index: SearchIndexEntry[],
  query: string,
  config: SearchConfig = {}
): SearchIndexEntry[] {
  const searchConfig = { ...defaultSearchConfig, ...config };
  const normalizedQuery = normalizeText(query, searchConfig);
  
  if (!normalizedQuery) return [];

  const results = index
    .map(entry => {
      const matchResult = performTextMatch(entry.text, normalizedQuery, searchConfig);
      return {
        ...entry,
        score: matchResult.score,
        matchType: matchResult.matchType,
      };
    })
    .filter(entry => entry.score >= searchConfig.minScore!)
    .sort((a, b) => b.score - a.score);

  return results.slice(0, searchConfig.maxResults);
}

/**
 * Build search suggestions from data
 */
export function buildSearchSuggestions<T = Ingredient>(
  data: T[],
  fields: string[],
  options: {
    maxSuggestions?: number;
    minLength?: number;
    maxLength?: number;
    excludeCommon?: boolean;
  } = {}
): string[] {
  const { maxSuggestions = 50, minLength = 2, maxLength = 50, excludeCommon = true } = options;
  
  const suggestions = new Set<string>();
  const commonWords = new Set(['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by']);

  data.forEach(item => {
    fields.forEach(field => {
      const value = getFieldValue(item, field);
      if (value) {
        const text = String(value);
        const words = text.toLowerCase().split(/\s+/);
        
        words.forEach(word => {
          const cleanWord = word.replace(/[^\w]/g, '');
          
          if (
            cleanWord.length >= minLength &&
            cleanWord.length <= maxLength &&
            (!excludeCommon || !commonWords.has(cleanWord))
          ) {
            suggestions.add(cleanWord);
          }
        });
      }
    });
  });

  return Array.from(suggestions)
    .sort()
    .slice(0, maxSuggestions);
}

/**
 * Get search statistics
 */
export function getSearchStats(results: SearchResult[]): {
  totalResults: number;
  exactMatches: number;
  partialMatches: number;
  fuzzyMatches: number;
  avgScore: number;
  topScore: number;
} {
  if (results.length === 0) {
    return {
      totalResults: 0,
      exactMatches: 0,
      partialMatches: 0,
      fuzzyMatches: 0,
      avgScore: 0,
      topScore: 0,
    };
  }

  const exactMatches = results.filter(r => r.matches.some(m => m.matchType === 'exact')).length;
  const partialMatches = results.filter(r => r.matches.some(m => m.matchType === 'partial')).length;
  const fuzzyMatches = results.filter(r => r.matches.some(m => m.matchType === 'fuzzy')).length;
  
  const scores = results.map(r => r.score);
  const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const topScore = Math.max(...scores);

  return {
    totalResults: results.length,
    exactMatches,
    partialMatches,
    fuzzyMatches,
    avgScore,
    topScore,
  };
}

/**
 * Debounce search function
 */
export function debounceSearch<T>(
  searchFn: (query: string) => T[],
  delay: number = 300
): (query: string) => Promise<T[]> {
  let timeoutId: NodeJS.Timeout;

  return (query: string): Promise<T[]> => {
    return new Promise((resolve) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        resolve(searchFn(query));
      }, delay);
    });
  };
}

/**
 * Throttle search function
 */
export function throttleSearch<T>(
  searchFn: (query: string) => T[],
  limit: number = 100
): (query: string) => T[] {
  let lastCall = 0;

  return (query: string): T[] => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      return searchFn(query);
    }
    return [];
  };
}

/**
 * Cache search results
 */
export function createSearchCache<T>(maxSize: number = 100) {
  const cache = new Map<string, T[]>();
  const accessOrder: string[] = [];

  return {
    get: (key: string): T[] | undefined => {
      if (cache.has(key)) {
        // Move to end (most recently used)
        const index = accessOrder.indexOf(key);
        if (index > -1) {
          accessOrder.splice(index, 1);
        }
        accessOrder.push(key);
        return cache.get(key);
      }
      return undefined;
    },

    set: (key: string, value: T[]): void => {
      if (cache.has(key)) {
        // Update existing
        cache.set(key, value);
        // Move to end
        const index = accessOrder.indexOf(key);
        if (index > -1) {
          accessOrder.splice(index, 1);
        }
        accessOrder.push(key);
      } else {
        // Add new
        if (cache.size >= maxSize) {
          // Remove least recently used
          const lru = accessOrder.shift();
          if (lru) {
            cache.delete(lru);
          }
        }
        cache.set(key, value);
        accessOrder.push(key);
      }
    },

    clear: (): void => {
      cache.clear();
      accessOrder.length = 0;
    },

    size: (): number => cache.size,
  };
}

/**
 * Search with caching
 */
export function createCachedSearch<T>(
  searchFn: (query: string) => T[],
  cacheSize: number = 100
) {
  const cache = createSearchCache<T>(cacheSize);

  return (query: string): T[] => {
    const cached = cache.get(query);
    if (cached) {
      return cached;
    }

    const results = searchFn(query);
    cache.set(query, results);
    return results;
  };
}

/**
 * Multi-field search with weights
 */
export function weightedSearch<T = Ingredient>(
  data: T[],
  query: string,
  fieldWeights: Record<string, number>,
  config: SearchConfig = {}
): SearchResult<T>[] {
  const searchConfig = { ...defaultSearchConfig, ...config };
  const normalizedQuery = normalizeText(query, searchConfig);
  
  if (!normalizedQuery) return [];

  const results: SearchResult<T>[] = [];

  for (const item of data) {
    const matches: SearchResult<T>['matches'] = [];
    let totalScore = 0;
    let totalWeight = 0;

    Object.entries(fieldWeights).forEach(([field, weight]) => {
      const value = getFieldValue(item, field);
      if (!value) return;

      const normalizedValue = normalizeText(String(value), searchConfig);
      const matchResult = performTextMatch(normalizedValue, normalizedQuery, searchConfig);

      if (matchResult.matches) {
        const weightedScore = matchResult.score * weight;
        matches.push({
          field,
          value: String(value),
          highlightedValue: highlightText(String(value), query, searchConfig),
          matchType: matchResult.matchType,
        });
        totalScore += weightedScore;
        totalWeight += weight;
      }
    });

    if (matches.length > 0 && totalWeight > 0) {
      const avgScore = totalScore / totalWeight;
      if (avgScore >= searchConfig.minScore!) {
        results.push({
          item,
          score: avgScore,
          matches,
        });
      }
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, searchConfig.maxResults);
}

// Export types
export type {
  SearchConfig,
  SearchResult,
  SearchIndexEntry,
};

