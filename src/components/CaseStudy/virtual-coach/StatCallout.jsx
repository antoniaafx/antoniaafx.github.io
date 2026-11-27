// Keep each research finding beside its explanation and optional note.
function StatCallout({ value, label, note }) {
  return (
    <div>
      <p className="type-subsection text-accent-dark">{value}</p>
      <p className="mt-2 type-body">{label}</p>
      {note && <p className="mt-2 type-caption">{note}</p>}
    </div>
  )
}

export default StatCallout
