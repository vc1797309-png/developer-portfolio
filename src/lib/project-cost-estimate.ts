export type ProjectType = 'landing' | 'company' | 'catalog' | 'crm' | 'erp';
export type ProjectModule = 'requests' | 'maps' | 'calculator' | 'admin' | 'seo' | 'documents' | 'accounts';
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
  payment: 'after-acceptance' | 'staged';
  items: EstimateLineItem[];
};

export const PROJECT_ESTIMATE_SELECT_EVENT = 'developer-portfolio:select-estimator-project';

const baseEstimates: Record<ProjectType, { price: number; minDays: number; maxDays: number }> = {
  landing: { price: 12000, minDays: 3, maxDays: 5 },
  company: { price: 20000, minDays: 5, maxDays: 8 },
  catalog: { price: 28000, minDays: 8, maxDays: 12 },
  crm: { price: 39000, minDays: 10, maxDays: 14 },
  erp: { price: 65000, minDays: 15, maxDays: 25 },
};

const moduleEstimates: Record<ProjectModule, { price: number; days: number }> = {
  requests: { price: 0, days: 0 },
  maps: { price: 0, days: 0 },
  calculator: { price: 4000, days: 1 },
  admin: { price: 5000, days: 1 },
  seo: { price: 3000, days: 1 },
  documents: { price: 7000, days: 2 },
  accounts: { price: 9000, days: 3 },
};

const projectsWithIncludedAdmin: ProjectType[] = ['catalog', 'crm', 'erp'];

export function isProjectModuleIncluded(project: ProjectType, moduleId: ProjectModule) {
  return moduleId === 'requests'
    || moduleId === 'maps'
    || (moduleId === 'admin' && projectsWithIncludedAdmin.includes(project));
}

export function getProjectModuleEstimate(project: ProjectType, moduleId: ProjectModule) {
  return isProjectModuleIncluded(project, moduleId) ? { price: 0, days: 0 } : moduleEstimates[moduleId];
}

export function getProjectPaymentType(totalPrice: number): ProjectEstimate['payment'] {
  return totalPrice <= 25000 ? 'after-acceptance' : 'staged';
}

export function calculateProjectEstimate(selection: EstimateSelection): ProjectEstimate {
  const base = baseEstimates[selection.project];
  const items: EstimateLineItem[] = [{ id: 'project', price: base.price, days: 0 }];
  const selected = new Set(selection.modules);
  selected.add('requests');
  selected.add('maps');
  if (projectsWithIncludedAdmin.includes(selection.project)) selected.add('admin');

  const moduleOrder: ProjectModule[] = ['requests', 'maps', 'calculator', 'admin', 'seo', 'documents', 'accounts'];
  for (const moduleId of moduleOrder) {
    if (!selected.has(moduleId)) continue;
    items.push({ id: moduleId, ...getProjectModuleEstimate(selection.project, moduleId) });
  }

  items.push(selection.content === 'help'
    ? { id: 'content', price: 3500, days: 1 }
    : { id: 'content', price: 0, days: 0 });

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const additionalDays = items.reduce((sum, item) => sum + item.days, 0);
  const minDays = base.minDays + additionalDays;
  const maxDays = base.maxDays + additionalDays;

  return {
    basePrice: base.price,
    baseDays: base.minDays,
    additionalDays,
    totalPrice,
    minDays,
    maxDays,
    payment: getProjectPaymentType(totalPrice),
    items,
  };
}
