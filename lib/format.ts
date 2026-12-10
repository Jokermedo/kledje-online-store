const priceFormatter = new Intl.NumberFormat('ar-EG', {
  style: 'currency',
  currency: 'EGP',
})

// A fixed time zone keeps server and browser renders identical.
const dateTimeFormatter = new Intl.DateTimeFormat('ar-EG', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Africa/Cairo',
})

export function formatPrice(cents: number) {
  return priceFormatter.format(cents / 100)
}

export function formatDateTime(date: Date) {
  return dateTimeFormatter.format(date)
}

export function toCents(amount: number) {
  return Math.round(amount * 100)
}
