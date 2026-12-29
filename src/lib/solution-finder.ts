import type { ContentSupport, ProjectType } from './project-cost-estimate.ts';

export type SolutionGoal = 'leads' | 'company' | 'excel';

const projectByGoal: Record<SolutionGoal, ProjectType> = {
  leads: 'landing',
  company: 'company',
  excel: 'crm',
};

export function getSolutionFinderSelection(goal: SolutionGoal, content: ContentSupport) {
  return {
    project: projectByGoal[goal],
    content,
  };
}
