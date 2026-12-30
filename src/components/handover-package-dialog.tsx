import { useState } from 'react';
import { ArrowUpRight, Check, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { PortfolioCopy } from '@/lib/portfolio-copy';

export function HandoverPackageDialog({ copy }: { copy: PortfolioCopy['handover'] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="handover-package-trigger-wrap">
        <div>
          <span className="handover-package-kicker"><FileText size={14} aria-hidden="true" /> HANDOVER / README / ACCEPTANCE</span>
          <p>{copy.intro}</p>
        </div>
        <button
          className="button button-secondary handover-package-trigger"
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          data-testid="button-open-handover-package"
        >
          {copy.open}<ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="handover-package-dialog"
          closeLabel={copy.close}
          data-testid="dialog-handover-package"
        >
          <DialogHeader className="handover-package-header">
            <p className="section-kicker">{copy.kicker}</p>
            <DialogTitle>{copy.title}</DialogTitle>
            <DialogDescription>{copy.intro}</DialogDescription>
          </DialogHeader>
          <div className="handover-package-grid">
            <section className="handover-readme">
              <h3>{copy.readmeTitle}</h3>
              <pre><code>{copy.readmeLines.join('\n')}</code></pre>
            </section>
            <section className="handover-checklist">
              <h3>{copy.checklistTitle}</h3>
              <ol>
                {copy.checklist.map((item) => (
                  <li key={item}><Check size={15} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ol>
            </section>
          </div>
          <section className="handover-npd">
            <div className="handover-npd-heading">
              <span>{copy.npdLabel}</span>
              <div>
                <h3>{copy.npdTitle}</h3>
                <p>{copy.npdDescription}</p>
              </div>
            </div>
            <strong>{copy.npdFormula}</strong>
            <p className="handover-npd-note">{copy.npdNote}</p>
          </section>
        </DialogContent>
      </Dialog>
    </>
  );
}
