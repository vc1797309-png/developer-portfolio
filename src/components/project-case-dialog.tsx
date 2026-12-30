import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Language } from '@/lib/portfolio-copy';

type ProjectDetails = {
  index: string;
  title: string;
  category: string;
  description: string;
  task: string;
  solution: string;
  result: string;
  stack: string;
  features?: string[];
  url?: string;
};

type ProjectCaseDialogProps = {
  project: ProjectDetails;
  visual: ReactNode;
  onOpenChange: (open: boolean) => void;
  onWantSimilar: () => void;
  demoAvailable: boolean;
  onRequestDemoAccess: () => void;
  onOpenDemo: () => void;
  language: Language;
};

function ProjectStages({ project, language }: { project: ProjectDetails; language: Language }) {
  const labels = language === 'ru'
    ? ['Бизнес-задача', 'Инженерное решение', 'Коммерческое применение']
    : ['Business task', 'Engineering solution', 'Commercial application'];
  const values = [project.task, project.solution, project.result];

  return (
    <ol className="project-case-architecture" aria-label={language === 'ru' ? 'Этапы инженерного кейса' : 'Engineering case stages'}>
      {values.map((value, index) => (
        <li key={labels[index]} data-testid={`project-case-architecture-step-${index + 1}`}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{labels[index]}</h3>
          <p>{value}</p>
        </li>
      ))}
    </ol>
  );
}

export default function ProjectCaseDialog({
  project,
  visual,
  onOpenChange,
  onWantSimilar,
  demoAvailable,
  onRequestDemoAccess,
  onOpenDemo,
  language,
}: ProjectCaseDialogProps) {
  const ru = language === 'ru';

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent
        className="project-dialog project-dialog-current"
        closeLabel={ru ? 'Закрыть окно' : 'Close dialog'}
        data-testid="dialog-project-details"
      >
        <DialogHeader className="project-dialog-header">
          <p className="section-kicker">{ru ? `Инженерный разбор · ${project.index}` : `Engineering breakdown · ${project.index}`}</p>
          <DialogTitle className="project-dialog-title">{project.title}</DialogTitle>
          <DialogDescription className="project-dialog-description">{project.description}</DialogDescription>
        </DialogHeader>

        <div className="project-case-current">
          <div className="dialog-visual">{visual}</div>

          <section className="project-case-block" aria-labelledby="project-case-architecture-title">
            <h3 id="project-case-architecture-title">{ru ? 'Три этапа решения' : 'Three stages'}</h3>
            <ProjectStages project={project} language={language} />
          </section>

          <section className="project-case-block" aria-labelledby="project-case-features">
            <h3 id="project-case-features">{ru ? 'Реализованные функции' : 'Implemented features'}</h3>
            <ul className="project-case-features" data-testid="list-project-case-features">
              {(project.features ?? []).map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>

          <section className="project-case-block">
            <h3>{ru ? 'Технологический стек' : 'Technology stack'}</h3>
            <p className="project-case-stack">{project.stack}</p>
          </section>

          <div className="project-case-check">
            {project.url && demoAvailable ? (
              <a
                className="button button-secondary"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onOpenDemo}
                data-testid="link-case-open-site"
              >
                {ru ? 'Открыть проект' : 'Open project'} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : project.url ? (
              <button
                className="button button-secondary"
                type="button"
                onClick={onRequestDemoAccess}
                data-testid="button-case-request-demo-access"
              >
                {ru ? 'Запросить доступ к демо' : 'Request demo access'} <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ) : null}
            <button
              className="button button-primary"
              type="button"
              onClick={onWantSimilar}
              data-testid="button-project-case-estimator"
            >
              {ru ? 'Заказать адаптацию' : 'Request an adaptation'}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
