import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { PortfolioCopy } from '@/lib/portfolio-copy';
import type { PortfolioItem } from '@/lib/portfolio-catalog';

type ProjectCaseDialogProps = {
  item: PortfolioItem;
  visual: ReactNode;
  onOpenChange: (open: boolean) => void;
  copy: PortfolioCopy['casePortfolio'];
};

export default function ProjectCaseDialog({
  item,
  visual,
  onOpenChange,
  copy,
}: ProjectCaseDialogProps) {
  const typeLabel = item.type === 'case' ? copy.caseType : copy.conceptType;
  const contactUrl = `https://wa.me/79955152981?text=${encodeURIComponent(copy.contactMessage(item.title, item.type))}`;
  const opensInCurrentTab = item.link?.includes('.vercel.app') ?? false;

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent
        className="project-dialog portfolio-item-dialog"
        closeLabel={copy.closeDialog}
        data-testid="dialog-project-details"
      >
        <DialogHeader className="project-dialog-header">
          <p className="section-kicker">{typeLabel} · {copy.categories[item.categoryId]}</p>
          <DialogTitle className="project-dialog-title">{item.title}</DialogTitle>
          <DialogDescription className="project-dialog-description">
            {item.summary}
          </DialogDescription>
        </DialogHeader>

        <div className="portfolio-item-details">
          <div className="dialog-visual">{visual}</div>
          {item.problem && (
            <section className="portfolio-detail-block">
              <h3>{copy.task}</h3>
              <p>{item.problem}</p>
            </section>
          )}
          {item.solution && (
            <section className="portfolio-detail-block">
              <h3>{copy.solution}</h3>
              <p>{item.solution}</p>
            </section>
          )}
          {item.result && (
            <section className="portfolio-detail-block">
              <h3>{copy.result}</h3>
              <p>{item.result}</p>
            </section>
          )}
          {item.features && item.features.length > 0 && (
            <section className="portfolio-detail-block">
              <h3>{copy.features}</h3>
              <ul className="portfolio-detail-features">
                {item.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
          )}
          {item.stack.length > 0 && (
            <section className="portfolio-detail-block">
              <h3>{copy.stack}</h3>
              <div className="project-stack project-case-stack" role="list" aria-label={copy.stack}>
                {item.stack.map((technology) => (
                  <span role="listitem" key={technology}>{technology}</span>
                ))}
              </div>
            </section>
          )}
          {item.gallery.length > 0 && (
            <section className="portfolio-detail-block">
              <h3>{copy.gallery}</h3>
              <div className="portfolio-detail-gallery">
                {item.gallery.map((image, index) => (
                  <img key={image} src={image} alt={`${item.title} — ${copy.gallery} ${index + 1}`} loading="lazy" />
                ))}
              </div>
            </section>
          )}
          <div className="portfolio-detail-actions">
            {item.link && (
              <a
                className="button button-secondary"
                href={item.link}
                target={opensInCurrentTab ? '_self' : '_blank'}
                rel={opensInCurrentTab ? undefined : 'noopener noreferrer'}
                data-testid="link-case-open-site"
              >
                {item.type === 'case' ? copy.projectLink : copy.openSite}
                {' '}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <a
              className="button button-primary"
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-case-contact"
            >
              {copy.sectionCta} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
