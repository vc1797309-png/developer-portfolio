import type { Language, PortfolioCopy } from '../lib/portfolio-copy';

type CrmRole = keyof PortfolioCopy['hero']['crmRoleViews'];

export default function CrmRolePreview({
  role,
  views,
  language,
}: {
  role: CrmRole;
  views: PortfolioCopy['hero']['crmRoleViews'];
  language: Language;
}) {
  return (
    <div
      className={`crm-role-preview crm-role-preview-${role}`}
      role="region"
      aria-live="polite"
      aria-label={views[role].title}
      data-testid="panel-crm-role-preview"
    >
      <div className="crm-role-preview-heading">
        <span>{language === 'ru' ? 'ДЕМО · ПРИМЕР ЭКРАНА' : 'DEMO · SAMPLE VIEW'}</span>
        <strong>{views[role].title}</strong>
      </div>

      {role === 'owner' && (
        <>
          <div className="crm-owner-metrics">
            {views.owner.metrics.map(({ label, value }) => (
              <div className="crm-owner-metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
                <i aria-hidden="true" />
              </div>
            ))}
          </div>
          <div className="crm-owner-chart">
            <div className="crm-owner-chart-heading">
              <strong>{views.owner.chartTitle}</strong>
              <span>{views.owner.chartSample}</span>
            </div>
            <svg viewBox="0 0 240 54" role="img" aria-label={`${views.owner.chartTitle} · ${views.owner.breakEvenLabel}`}>
              <line className="crm-chart-grid-line" x1="4" y1="46" x2="236" y2="46" />
              <line className="crm-chart-break-even" x1="4" y1="29" x2="236" y2="29" />
              <polyline className="crm-chart-revenue" points="6,42 42,36 78,39 114,25 150,31 186,18 234,10" />
            </svg>
            <span className="crm-owner-break-even-label">{views.owner.breakEvenLabel}</span>
          </div>
          <p className="crm-role-preview-note">{views.owner.note}</p>
        </>
      )}

      {role === 'manager' && (
        <>
          <div className="crm-manager-table-wrap">
            <table className="crm-manager-table">
              <caption className="sr-only">{views.manager.title}</caption>
              <thead>
                <tr>{views.manager.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
              </thead>
              <tbody>
                {views.manager.rows.map(({ district, order, assignment, status }) => (
                  <tr key={`${district}-${order}`}>
                    <td>{district}</td>
                    <td>{order}</td>
                    <td>{assignment}</td>
                    <td><span className="crm-order-status">{status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="crm-role-preview-note">{views.manager.note}</p>
        </>
      )}

      {role === 'customer' && (
        <>
          <p className="crm-customer-intro">{views.customer.intro}</p>
          <ul className="crm-customer-offers">
            {views.customer.offers.map((offer, index) => (
              <li key={offer}>
                <span>0{index + 1}</span>
                <strong>{offer}</strong>
              </li>
            ))}
          </ul>
          <div className="crm-customer-footer">
            <span className="crm-role-preview-note">{views.customer.note}</span>
            <span className="crm-customer-action">{views.customer.action}</span>
          </div>
        </>
      )}
    </div>
  );
}
