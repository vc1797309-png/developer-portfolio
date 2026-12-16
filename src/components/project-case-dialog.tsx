import { useState, type KeyboardEvent, type ReactNode } from 'react';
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
  language: Language;
};

const tabsByLanguage = {
  ru: [
    { id: 'task', label: 'Задача' },
    { id: 'solution', label: 'Решение' },
    { id: 'result', label: 'Результат' },
    { id: 'stack', label: 'Стек' },
    { id: 'visual', label: 'Визуал' },
  ],
  en: [
    { id: 'task', label: 'Brief' },
    { id: 'solution', label: 'Approach' },
    { id: 'result', label: 'Outcome' },
    { id: 'stack', label: 'Stack' },
    { id: 'visual', label: 'Visual' },
  ],
} as const;

type ProjectTab = (typeof tabsByLanguage.ru)[number]['id'];

export default function ProjectCaseDialog({
  project,
  visual,
  onOpenChange,
  language,
}: ProjectCaseDialogProps) {
  const tabs = tabsByLanguage[language];
  const [activeTab, setActiveTab] = useState<ProjectTab>('task');

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const tabButtons = Array.from(
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [],
    );
    const currentIndex = tabButtons.indexOf(event.currentTarget);
    const nextIndex = event.key === 'ArrowRight'
      ? (currentIndex + 1) % tabButtons.length
      : event.key === 'ArrowLeft'
        ? (currentIndex - 1 + tabButtons.length) % tabButtons.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? tabButtons.length - 1
            : -1;

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextTab = tabButtons[nextIndex];
      setActiveTab(nextTab.id.replace('project-tab-', '') as ProjectTab);
      nextTab.focus();
    }
  };

  const activeContent = activeTab === 'visual'
    ? null
    : project[activeTab];

  if (language === 'ru') {
    return (
      <Dialog open onOpenChange={onOpenChange}>
        <DialogContent className="project-dialog project-dialog-current" closeLabel="Закрыть окно" data-testid="dialog-project-details">
          <DialogHeader className="project-dialog-header">
            <p className="section-kicker">Кейс · {project.category}</p>
            <DialogTitle className="project-dialog-title">{project.title}</DialogTitle>
            <DialogDescription className="project-dialog-description">
              {project.description}
            </DialogDescription>
          </DialogHeader>

          <div className="project-case-current">
            <div className="dialog-visual">{visual}</div>
            <section className="project-case-block" aria-labelledby="project-case-task">
              <h3 id="project-case-task">Задача</h3>
              <p>{project.task}</p>
            </section>
            <section className="project-case-block" aria-labelledby="project-case-solution">
              <h3 id="project-case-solution">Решение</h3>
              <p>{project.solution}</p>
            </section>
            <section className="project-case-block" aria-labelledby="project-case-features">
              <h3 id="project-case-features">Фичи</h3>
              <ul className="project-case-features">
                {(project.features ?? []).map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
            <section className="project-case-block" aria-labelledby="project-case-stack">
              <h3 id="project-case-stack">Стек</h3>
              <div className="project-stack project-case-stack" role="list" aria-label="Технологии проекта">
                {project.stack.split(' · ').map((technology) => (
                  <span role="listitem" key={technology}>{technology}</span>
                ))}
              </div>
            </section>
            {project.url && (
              <div className="project-case-check">
                <span className="project-case-check-label">Проверить</span>
                <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer" data-testid="link-case-open-site">
                  Открыть сайт <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="project-dialog" closeLabel="Close dialog" data-testid="dialog-project-details">
        <DialogHeader className="project-dialog-header">
          <p className="section-kicker">Case study · {project.index}</p>
          <DialogTitle className="project-dialog-title">{project.title}</DialogTitle>
          <DialogDescription className="project-dialog-description">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="project-tabs" role="tablist" aria-label={`Project sections “${project.title}”`}>
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`project-tab-${id}`}
              aria-selected={activeTab === id}
              aria-controls="project-tabpanel"
              tabIndex={activeTab === id ? 0 : -1}
              className={`project-tab${activeTab === id ? ' is-active' : ''}`}
              onClick={() => setActiveTab(id)}
              onKeyDown={handleTabKeyDown}
              data-testid={`tab-project-${id}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          className="project-tabpanel"
          id="project-tabpanel"
          role="tabpanel"
          aria-labelledby={`project-tab-${activeTab}`}
          tabIndex={0}
          data-testid="panel-project-details"
        >
          {activeTab === 'visual' ? (
            <div className="dialog-visual">{visual}</div>
          ) : (
            <dl className="dialog-fact">
              <dt>{tabs.find((tab) => tab.id === activeTab)?.label}</dt>
              <dd>{activeContent}</dd>
            </dl>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
