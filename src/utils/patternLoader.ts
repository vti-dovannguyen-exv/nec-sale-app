// Utility to load category pattern JSON files

import type { CategoryPattern } from '../types/categoryPattern';

// Pattern cache
const patternCache: Record<string, CategoryPattern> = {};

/**
 * Load a category pattern from JSON file using fetch
 * @param patternFileName - Name of the pattern file (e.g., 'pattern_6A_xl_diagonal.json')
 * @returns Promise<CategoryPattern>
 */
async function loadPatternData(patternFileName: string): Promise<CategoryPattern> {
  // Check cache first
  if (patternCache[patternFileName]) {
    return patternCache[patternFileName];
  }

  try {
    // Use encoded URL to handle spaces in folder names
    const url = `/sample%20data/category_json/${patternFileName}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch pattern: ${patternFileName} (${response.status})`);
    }
    
    const pattern = await response.json() as CategoryPattern;
    patternCache[patternFileName] = pattern;
    return pattern;
  } catch (error) {
    console.error(`Error loading pattern ${patternFileName}:`, error);
    throw error;
  }
}

/**
 * Load a category pattern from JSON file
 * @param patternFileName - Name of the pattern file (e.g., 'pattern_6A_xl_diagonal.json')
 * @returns Promise<CategoryPattern>
 */
export async function loadPattern(patternFileName: string): Promise<CategoryPattern> {
  return loadPatternData(patternFileName);
}

/**
 * Get available pattern file names
 */
export function getAvailablePatterns(): string[] {
  return [
    'pattern_6A_xl_diagonal.json',
    'pattern_10A_all_large.json',
    'pattern_6C_xl_parallel_top.json',
    'pattern_9C_xl_top_right.json',
    'pattern_9D_xl_center_top.json',
  ];
}

/**
 * Get default pattern file name
 */
export function getDefaultPattern(): string {
  return 'pattern_6A_xl_diagonal.json';
}

/**
 * Get pattern display name mapping
 */
export function getPatternDisplayNames(): Record<string, string> {
  return {
    'pattern_6A_xl_diagonal.json': 'Pattern 6A: XL Diagonal (左上↘右下)',
    'pattern_10A_all_large.json': 'Pattern 10A: All Large Buttons',
    'pattern_6C_xl_parallel_top.json': 'Pattern 6C: XL Parallel Top',
    'pattern_9C_xl_top_right.json': 'Pattern 9C: XL Top Right',
    'pattern_9D_xl_center_top.json': 'Pattern 9D: XL Center Top',
  };
}
