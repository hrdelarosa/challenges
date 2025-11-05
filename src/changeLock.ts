export function changeLock(current: string, target: string): number {
  let totalMoves = 0

  if (current === target) return 0

  for (let i = 0; i < current.length; i++) {
    if (current[i] !== target[i]) {
      const diff = Math.abs(Number(current[i]) - Number(target[i]))
      totalMoves += Math.min(diff, 10 - diff)
    }
  }

  return totalMoves
}

// Pruebas de la función
const tests = [
  ['0022', '0044'],
  ['0000', '9999'],
  ['1234', '5678'],
  ['0000', '0000'],
  ['1357', '2468'],
]

tests.forEach((test) => {
  const result = changeLock(test[0], test[1])
  console.log(`- ${result}`)
})
