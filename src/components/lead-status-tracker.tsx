import { useState, type FormEvent } from 'react';
import { Check, LoaderCircle, Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';
import {
  LeadStatusError,
  loadLeadStatusCode,
  lookupLeadStatus,
  normalizeLeadStatusCode,
  type LeadProgressStage,
  type LeadStatusErrorKind,
  type LeadStatusResult,
} from '@/lib/lead-status';

const progressStages: LeadProgressStage[] = ['accepted', 'review', 'proposal_ready'];

export function LeadStatusTracker({ language }: { language: Language }) {
  const copy = portfolioCopy[language].leadStatusTracker;
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<LeadStatusResult | null>(null);
  const [error, setError] = useState<LeadStatusErrorKind | null>(null);
  const [loading, setLoading] = useState(false);

  const openTracker = () => {
    let savedCode: string | null = null;
    try {
      savedCode = loadLeadStatusCode(window.localStorage);
    } catch {
      // Manual entry remains available if browser storage is blocked.
    }
    setCode(savedCode ?? '');
    setResult(null);
    setError(null);
    setOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult(null);
    setError(null);
    const normalizedCode = normalizeLeadStatusCode(code);
    if (!normalizedCode) {
      setError('invalid');
      return;
    }
    setLoading(true);
    try {
      const lookup = await lookupLeadStatus(
        normalizedCode,
        import.meta.env.BASE_URL,
        window.location.origin,
      );
      setResult(lookup);
    } catch (lookupError) {
      setError(lookupError instanceof LeadStatusError ? lookupError.kind : 'unavailable');
    } finally {
      setLoading(false);
    }
  };

  const stageIndex = result?.stage ? progressStages.indexOf(result.stage) : -1;
  const progressPercent = stageIndex === 0 ? 33 : stageIndex === 1 ? 66 : stageIndex === 2 ? 100 : 0;
  const errorMessage = error
    ? error === 'invalid'
      ? copy.invalid
      : error === 'not-found'
        ? copy.notFound
        : error === 'rate-limited'
          ? copy.rateLimited
          : copy.unavailable
    : '';

  return (
    <>
      <button
        className="lead-status-trigger"
        type="button"
        aria-haspopup="dialog"
        onClick={openTracker}
        data-testid="button-open-lead-status"
      >
        <Search size={15} aria-hidden="true" />{copy.open}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="lead-status-dialog"
          closeLabel={copy.close}
          data-testid="dialog-lead-status"
        >
          <DialogHeader className="lead-status-header">
            <p className="section-kicker">{copy.kicker}</p>
            <DialogTitle>{copy.title}</DialogTitle>
            <DialogDescription>{copy.intro}</DialogDescription>
          </DialogHeader>
          <form className="lead-status-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="lead-status-code">{copy.codeLabel}</label>
            <div className="lead-status-input-row">
              <input
                id="lead-status-code"
                type="text"
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                placeholder={copy.codePlaceholder}
                maxLength={37}
                autoComplete="off"
                aria-invalid={error === 'invalid'}
                aria-describedby={errorMessage ? 'lead-status-error' : undefined}
                data-testid="input-lead-status-code"
              />
              <button
                className="button button-primary"
                type="submit"
                disabled={loading}
                aria-busy={loading}
                data-testid="button-check-lead-status"
              >
                {loading
                  ? <><LoaderCircle size={15} className="lead-status-spinner" aria-hidden="true" />{copy.checking}</>
                  : <>{copy.submit}<Search size={15} aria-hidden="true" /></>}
              </button>
            </div>
            {errorMessage && <p className="lead-status-error" id="lead-status-error" role="alert">{errorMessage}</p>}
          </form>
          {result && (
            <div className="lead-status-result" role="status" data-testid="panel-lead-status-result">
              <p className="lead-status-reference">#{result.code}</p>
              {stageIndex < 0 ? (
                <p className="lead-status-unknown">{copy.unknown}</p>
              ) : (
                <>
                  <div
                    className="lead-status-progress-track"
                    role="progressbar"
                    aria-label={copy.progressLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progressPercent}
                  >
                    <span style={{ width: `${progressPercent}%` }} />
                  </div>
                  <ol className="lead-status-steps">
                    {copy.stages.map((stage, index) => {
                      const complete = index < stageIndex || stageIndex === 2;
                      const active = index === stageIndex && stageIndex < 2;
                      return (
                        <li
                          className={`${complete ? 'is-complete' : ''}${active ? ' is-active' : ''}`}
                          key={stage}
                          aria-current={active ? 'step' : undefined}
                        >
                          <span className="lead-status-step-marker">
                            {complete ? <Check size={14} aria-hidden="true" /> : index + 1}
                          </span>
                          <span>{stage}</span>
                        </li>
                      );
                    })}
                  </ol>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
