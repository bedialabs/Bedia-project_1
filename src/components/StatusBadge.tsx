type Status = 'Planned' | 'Researching' | 'In Development' | 'In Testing' | 'Validated' | 'Completed'
export default function StatusBadge({ status = 'Planned' }: { status?: Status | string }) {
  const cls = status.toLowerCase().replaceAll(' ', '-')
  return <span className={`status status-${cls}`}><i />{status}</span>
}
