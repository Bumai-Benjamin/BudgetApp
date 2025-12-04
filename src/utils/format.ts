export function formatCurrency(amount: number, currency = 'USD', locale?: string) {
  try {
    return new Intl.NumberFormat(locale || undefined, { style: 'currency', currency }).format(amount)
  } catch (e) {
    // fallback: show amount with currency code
    return `${currency} ${amount.toFixed(2)}`
  }
}
