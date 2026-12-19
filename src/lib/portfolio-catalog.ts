export type PortfolioItemType = 'case' | 'concept';
export type PortfolioItemTypeFilter = 'all' | PortfolioItemType;
export type PortfolioCategoryId = 'knowledge' | 'services' | 'food' | 'catalogs';

export type PortfolioItem = {
  id: string;
  type: PortfolioItemType;
  categoryId: PortfolioCategoryId;
  title: string;
  summary: string;
  problem?: string;
  solution?: string;
  result?: string;
  stack: string[];
  cover: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  gallery: string[];
  link?: string;
  features?: string[];
  visual?: 'literacy' | 'woodcraft' | 'mobile' | 'api' | 'health' | 'blueprint' | 'courier';
  featured: boolean;
  order: number;
};

export type PortfolioFilters = {
  type: PortfolioItemTypeFilter;
  category: PortfolioCategoryId | 'all';
};

export function filterPortfolioItems(
  items: PortfolioItem[],
  filters: PortfolioFilters,
): PortfolioItem[] {
  return items
    .filter((item) => filters.type === 'all' || item.type === filters.type)
    .filter((item) => filters.category === 'all' || item.categoryId === filters.category)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);
}

export function getPortfolioCategories(
  items: PortfolioItem[],
  type: PortfolioItemTypeFilter,
): PortfolioCategoryId[] {
  const available = new Set(
    items
      .filter((item) => type === 'all' || item.type === type)
      .map((item) => item.categoryId),
  );

  return (['knowledge', 'services', 'food', 'catalogs'] as const)
    .filter((category) => available.has(category));
}
