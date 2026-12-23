// Shown above the Subscribers list in the admin.
export function ExportSubscribers() {
  return (
    <div style={{ marginBottom: 16 }}>
      <a href="/api/subscribers/export" className="btn btn--style-secondary btn--size-small" download>
        Download all as CSV
      </a>
    </div>
  )
}
