/** Quotes every cell and defuses values a spreadsheet would run as a formula. */
export const toCsv = (rows: unknown[][]) =>
  rows.map((row) => row.map((v) => {
    const text = String(v ?? '')
    return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`
  }).join(',')).join('\r\n')

export function downloadCsv(name: string, header: string[], rows: unknown[][]) {
  const url = URL.createObjectURL(new Blob(['\uFEFF' + toCsv([header, ...rows])], { type: 'text/csv;charset=utf-8' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: name })
  link.click()
  URL.revokeObjectURL(url)
}
