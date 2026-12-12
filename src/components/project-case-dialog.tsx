import { useState, type KeyboardEvent, type ReactNode } from 'react';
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
  description: string;
  task: string;
  solution: string;
  result: string;
  stack: string;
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

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="project-dialog" closeLabel={language === 'ru' ? 'Закрыть окно' : 'Close dialog'} data-testid="dialog-project-details">
        <DialogHeader className="project-dialog-header">
          <p className="section-kicker">{language === 'ru' ? 'Кейс' : 'Case study'} · {project.index}</p>
          <DialogTitle className="project-dialog-title">{project.title}</DialogTitle>
          <DialogDescription className="project-dialog-description">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="project-tabs" role="tablist" aria-label={`${language === 'ru' ? 'Разделы проекта' : 'Project sections'} “${project.title}”`}>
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
