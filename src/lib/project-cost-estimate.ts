export type ProjectType = 'landing' | 'company' | 'catalog' | 'crm' | 'erp';
export type ProjectModule =
  | 'requests'
  | 'maps'
  | 'calculator'
  | 'cart'
  | 'booking'
  | 'admin'
  | 'seo'
  | 'search'
  | 'documents'
  | 'accounts'
  | 'notifications'
  | 'pwa'
  | 'launch'
  | 'bilingual'
  | 'crmIntegration'
  | 'ymlFeed'
  | 'deliveryMap'
  | 'onlinePayments'
  | 'accountingSync';
export type ContentSupport = 'ready' | 'help';
export type ProjectModuleCategory = 'conversion' | 'automation' | 'infrastructure';
export type ProjectModuleStatus = 'included' | 'optional' | 'not-applicable';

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

export type ProjectModuleDefinition = {
  price: number;
  days: number;
  category: ProjectModuleCategory;
  includedIn?: ProjectType[];
  notApplicableFor?: ProjectType[];
};

export const PROJECT_ESTIMATE_SELECT_EVENT = 'developer-portfolio:select-estimator-project';

const baseEstimates: Record<ProjectType, { price: number; minDays: number; maxDays: number }> = {
  landing: { price: 12000, minDays: 3, maxDays: 5 },
  company: { price: 20000, minDays: 5, maxDays: 8 },
  catalog: { price: 28000, minDays: 8, maxDays: 12 },
  crm: { price: 39000, minDays: 10, maxDays: 14 },
  erp: { price: 65000, minDays: 15, maxDays: 25 },
};

export const projectModules: Record<ProjectModule, ProjectModuleDefinition> = {
  requests: { price: 0, days: 0, category: 'conversion', includedIn: ['landing', 'company', 'catalog', 'crm', 'erp'] },
  maps: { price: 2000, days: 0, category: 'conversion', includedIn: ['landing', 'company', 'catalog'], notApplicableFor: ['crm'] },
  calculator: { price: 4000, days: 1, category: 'conversion', includedIn: ['erp'] },
  cart: { price: 5000, days: 1, category: 'conversion', includedIn: ['catalog', 'erp'], notApplicableFor: ['crm'] },
  booking: { price: 4500, days: 1, category: 'conversion' },
  admin: { price: 5000, days: 1, category: 'automation', includedIn: ['catalog', 'crm', 'erp'] },
  seo: { price: 3000, days: 1, category: 'infrastructure', includedIn: ['company', 'catalog'], notApplicableFor: ['crm', 'erp'] },
  search: { price: 4000, days: 1, category: 'automation', includedIn: ['catalog', 'crm', 'erp'], notApplicableFor: ['landing'] },
  documents: { price: 7000, days: 2, category: 'automation', includedIn: ['erp'] },
  accounts: { price: 9000, days: 3, category: 'automation', includedIn: ['erp'] },
  notifications: { price: 5000, days: 1, category: 'automation', includedIn: ['crm', 'erp'] },
  pwa: { price: 4500, days: 1, category: 'infrastructure' },
  launch: { price: 2500, days: 1, category: 'infrastructure', includedIn: ['erp'] },
  bilingual: { price: 6000, days: 2, category: 'infrastructure' },
  crmIntegration: { price: 4000, days: 1, category: 'automation' },
  ymlFeed: { price: 4500, days: 1, category: 'automation', includedIn: ['catalog'] },
  deliveryMap: { price: 6000, days: 2, category: 'automation' },
  onlinePayments: { price: 7000, days: 2, category: 'automation' },
  accountingSync: { price: 15000, days: 3, category: 'automation' },
};

export const projectModuleIds = Object.keys(projectModules) as ProjectModule[];

export function getProjectModuleStatus(project: ProjectType, moduleId: ProjectModule): ProjectModuleStatus {
  const definition = projectModules[moduleId];
  if (definition.includedIn?.includes(project)) return 'included';
  if (definition.notApplicableFor?.includes(project)) return 'not-applicable';
  return 'optional';
}

export function isProjectModuleIncluded(project: ProjectType, moduleId: ProjectModule) {
  return getProjectModuleStatus(project, moduleId) === 'included';
}

export function isProjectModuleNotApplicable(project: ProjectType, moduleId: ProjectModule) {
  return getProjectModuleStatus(project, moduleId) === 'not-applicable';
}

export function getProjectModuleEstimate(project: ProjectType, moduleId: ProjectModule) {
  return getProjectModuleStatus(project, moduleId) === 'optional'
    ? { price: projectModules[moduleId].price, days: projectModules[moduleId].days }
    : { price: 0, days: 0 };
}

export function getProjectPaymentType(totalPrice: number): ProjectEstimate['payment'] {
  return totalPrice <= 25000 ? 'after-acceptance' : 'staged';
}

export function calculateProjectEstimate(selection: EstimateSelection): ProjectEstimate {
  const base = baseEstimates[selection.project];
  const selected = new Set(selection.modules.filter((moduleId) => !isProjectModuleNotApplicable(selection.project, moduleId)));
  const items: EstimateLineItem[] = [{ id: 'project', price: base.price, days: 0 }];

  for (const moduleId of projectModuleIds) {
    const status = getProjectModuleStatus(selection.project, moduleId);
    if (status === 'included' || (status === 'optional' && selected.has(moduleId))) {
      items.push({ id: moduleId, ...getProjectModuleEstimate(selection.project, moduleId) });
    }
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
