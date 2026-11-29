function EvidenceResponse({ caption, heading, pairs }) {
  return (
    <div className="overflow-hidden rounded-panel border border-line">
      <table role="table" className="block w-full table-fixed border-collapse wrap-break-word sm:table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="block border-b border-line sm:table-header-group">
          <tr role="row" className="grid grid-cols-2 sm:table-row">
            <th role="columnheader" scope="col" className="px-4 py-3 text-left type-label">{heading.left}</th>
            <td aria-hidden="true" className="hidden w-8 sm:table-cell" />
            <th role="columnheader" scope="col" className="px-4 py-3 text-left type-label">{heading.right}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-line sm:table-row-group">
          {pairs.map(({ evidenceText, responseText, flag }) => (
            <tr key={evidenceText} role="row" className="grid gap-2 px-4 py-3 sm:table-row sm:p-0">
              <td role="cell" className="align-top type-body sm:px-4 sm:py-3">
                {evidenceText}
                {flag && (
                  <>
                    <sup aria-hidden="true" className="ml-0.5 text-accent-dark">*</sup>
                    <span className="sr-only"> (design goal, not a direct research finding)</span>
                  </>
                )}
              </td>
              <td aria-hidden="true" className="text-center align-middle text-ink-muted">
                <span className="inline-block rotate-90 sm:rotate-0">→</span>
              </td>
              <td role="cell" className="align-top type-body font-semibold sm:px-4 sm:py-3">{responseText}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EvidenceResponse
