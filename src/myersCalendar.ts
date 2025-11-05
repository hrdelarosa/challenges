export function myersCalendar(year: number): string[] {
  if (!Number.isInteger(year) || year < 1) return []

  const formatDate = (date: Date): string =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(date.getDate()).padStart(2, '0')}`

  const days: string[] = []

  for (let i = 0; i < 12; i++) {
    const day = new Date(year, i, 13)
    if (day.getDay() === 5) days.push(formatDate(day))
  }

  days.push(formatDate(new Date(year, 9, 31)))

  days.sort((a, b) => new Date(a).getTime() - new Date(b).getTime())

  return [...days]
}

// Pruebas de la función
const tests = [2025, 2026, 2024, NaN, -1, 0]

tests.forEach((test) => {
  const result = myersCalendar(test)
  console.log(`- ${result}`)
})
