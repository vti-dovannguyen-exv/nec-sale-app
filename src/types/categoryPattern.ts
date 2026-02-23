// Type definitions for Category Pattern JSON structure

export interface CategoryName {
  jp: string;
  en: string;
  cn: string;
  kr: string;
}

export interface CategoryImage {
  jp: string;
  en: string;
  cn: string;
  kr: string;
}

export interface GridSize {
  colSpan: number;
  rowSpan: number;
}

export interface GridPosition {
  row: number;
  col: number;
}

export interface Category {
  order: number;
  categoryCode: string;
  categoryName: CategoryName;
  categoryImage: CategoryImage;
  buttonType: "カテゴリボタン特大" | "カテゴリボタン大";
  gridSize: GridSize;
  gridPosition: GridPosition;
  imageDisplayMode: string;
  backgroundColor: string;
  fontColor: string;
  fontSize: number;
  displayStatus: "ON" | "OFF";
}

export interface ScreenHeader {
  title: CategoryName;
  showBackButton: boolean;
  showLanguageSelector: boolean;
  defaultLanguage: "jp" | "en" | "cn" | "kr";
}

export interface Grid {
  columns: number;
  rows: number;
  totalSlots: number;
}

export interface Summary {
  totalCategories: number;
  buttonXL_2x2: number;
  buttonL_1x1: number;
  slotsUsed: number;
  slotsEmpty: number;
}

export interface CategoryPattern {
  patternId: string;
  patternName: string;
  description: string;
  grid: Grid;
  summary: Summary;
  screenHeader: ScreenHeader;
  categories: Category[];
  gridMap: (string | null)[][];
}

export type Language = "jp" | "en" | "cn" | "kr";
