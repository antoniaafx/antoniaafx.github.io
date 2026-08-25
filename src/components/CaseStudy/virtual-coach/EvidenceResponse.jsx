// A row-based editorial composition: no container around each pair, just
// a hairline rule between rows and a responsive two/three-column split.
// Desktop: evidence | connector | response, side by side. Mobile:
// evidence, then response, stacked — the connector glyph itself switches
// between → and ↓ by breakpoint (both rendered, one hidden each way)
// rather than the layout relying on it for meaning.
//
// `heading` (optional) renders one column-header row above the pairs —
// e.g. "Research insight" / "Design response", or "Designed experience" /
// "Prototype limitation" — so the relationship is stated once for the
// whole mapping instead of repeating an eyebrow label on every row.
// `pairs` no longer carry their own per-row labels: the shared heading
// already says what column is what, so a per-row "Insight"/"Designed"
// caption above every single item would just repeat it.
//
// `pair.flag` marks a row whose relationship isn't literally the same
// kind as the others (e.g. a design goal rather than a direct research
// finding) — shown as a small superscript asterisk on that row's evidence
// text, explained once via `footnote` below the whole mapping rather than
// a repeated label on every row. The asterisk carries a screen-reader-only
// note inline (not just `footnote` at the end of the whole list), so the
// distinction is announced at the row it actually applies to, not only
// available to a reader who keeps going to the very end.
//
// evidenceText uses `text-ink` (was `text-ink-soft`) — both this and
// "Where the platform fell short" read as washed out with the muted tone,
// since it sat directly beside `responseText`'s already-full-strength
// `text-ink`/`font-medium`. Reusing the same `text-ink` the response side
// (and e.g. Revisiting Virtual Coach's own "Now" column) already relies
// on for its stronger tier — no new color token, no weight change on this
// side, so the existing evidence/response weight distinction (font-medium
// marks the response as the resulting decision) still holds.
function Connector() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center text-ink-muted">
      <span className="sm:hidden">↓</span>
      <span className="hidden sm:inline">→</span>
    </span>
  )
}

function EvidenceResponse({ heading, pairs, footnote }) {
  return (
    <div>
      {heading && (
        <div className="hidden border-b border-line pb-2 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
          <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{heading.left}</p>
          <span aria-hidden="true" />
          <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{heading.right}</p>
        </div>
      )}
      <div className="divide-y divide-line border-y border-line sm:border-t-0">
        {pairs.map((pair) => (
          <div
            key={pair.evidenceText}
            className="grid gap-3 py-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-6"
          >
            <p className="text-ink">
              {pair.evidenceText}
              {pair.flag && (
                <sup className="ml-0.5 font-medium text-accent-dark">
                  *<span className="sr-only"> (design goal, not a direct research finding)</span>
                </sup>
              )}
            </p>
            <Connector />
            <p className="font-medium text-ink">{pair.responseText}</p>
          </div>
        ))}
      </div>
      {footnote && <p className="mt-4 text-sm text-ink-muted">{footnote}</p>}
    </div>
  )
}

export default EvidenceResponse
