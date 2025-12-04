export function exportLocalData(): string {
  const keys = ['transactions','budgets','currency']
  const out: Record<string, any> = {}
  for (const k of keys) {
    try { out[k] = JSON.parse(localStorage.getItem(k) || 'null') } catch { out[k] = localStorage.getItem(k) }
  }
  const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `budgetapp_export_${new Date().toISOString()}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
  return a.download
}

export function prepareLocalExportObject() {
  const keys = ['transactions','budgets','currency']
  const out: Record<string, any> = {}
  for (const k of keys) {
    try { out[k] = JSON.parse(localStorage.getItem(k) || 'null') } catch { out[k] = localStorage.getItem(k) }
  }
  return out
}
