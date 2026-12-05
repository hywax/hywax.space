export default function formatDate(date: string, locales?: string) {
  return new Intl.DateTimeFormat(locales, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(date))
}
