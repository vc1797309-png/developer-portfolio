export type ProjectType = 'landing' | 'company' | 'catalog' | 'portal' | 'crm';
export type ProjectModule = 'requests' | 'calculator' | 'maps' | 'admin' | 'seo' | 'accounts';
export type ContentSupport = 'ready' | 'help';

export type EstimateSelection = {
  project: ProjectType;
  modules: ProjectModule[];
  content: ContentSupport;
};

export type EstimateLineItem = {
  id: 'project' | ProjectModule | 'content';
  price: number;
  days: number;
};

export type ProjectEstimate = {
  basePrice: number;
  baseDays: number;
  additionalDays: number;
  totalPrice: number;
  minDays: number;
  maxDays: number;
  comparisonPrice: number;
  payment: 'after-acceptance' | 'staged';
  items: EstimateLineItem[];
};

export const PROJECT_ESTIMATE_SELECT_EVENT = 'developer-portfolio:select-estimator-project';

const baseEstimates: Record<ProjectType, { price: number; days: number }> = {
  landing: { price: 9000, days: 3 },
  company: { price: 16000, days: 5 },
  catalog: { price: 24000, days: 9 },
  portal: { price: 30000, days: 14 },
  crm: { price: 38000, days: 12 },
};

const moduleEstimates: Record<Exclude<ProjectModule, 'requests'>, { price: number; days: number }> = {
  calculator: { price: 3000, days: 1 },
  maps: { price: 1500, days: 0 },
  admin: { price: 4000, days: 1 },
  seo: { price: 2500, days: 1 },
  accounts: { price: 12000, days: 3 },
};

export function calculateProjectEstimate(selection: EstimateSelection): ProjectEstimate {
  const base = baseEstimates[selection.project];
  const items: EstimateLineItem[] = [{ id: 'project', price: base.price, days: base.days }];

  for (const moduleId of selection.modules) {
    items.push(moduleId === 'requests'
      ? { id: moduleId, price: 0, days: 0 }
      : { id: moduleId, ...moduleEstimates[moduleId] });
  }

  items.push(selection.content === 'help'
    ? { id: 'content', price: 3000, days: 1 }
    : { id: 'content', price: 0, days: 0 });

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const additionalDays = items.reduce((sum, item) => sum + item.days, 0) - base.days;
  const totalDays = base.days + additionalDays;

  return {
    basePrice: base.price,
    baseDays: base.days,
    additionalDays,
    totalPrice,
    minDays: totalDays,
    maxDays: totalDays + 2,
    comparisonPrice: Math.round(totalPrice * 2.8 / 1000) * 1000,
    payment: totalPrice <= 25000 ? 'after-acceptance' : 'staged',
    items,
  };
}
