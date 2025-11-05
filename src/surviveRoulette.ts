function surviveRoulette(n: number, k: number): number {
  let j = 0

  for (let i = 1; i < n; i++) j = (j + k) % (i + 1)

  return j
}

const tests = [
  [4, 2],
  [5, 3],
  [5, 10],
]

tests.forEach((test) => {
  const result = surviveRoulette(test[0], test[1])
  console.log(`- ${result}`)
})
