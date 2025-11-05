// Letter "sheep"
export function countSheep(letters: string): number {
  const sheep = {
    s: 0,
    h: 0,
    e: 0,
    p: 0,
  }

  for (const letter of letters)
    if (letter in sheep) sheep[letter as keyof typeof sheep]++

  return Math.min(sheep.s, sheep.h, Math.floor(sheep.e / 2), sheep.p)
}

// Pruebas de la función
const tests = [
  'sheepxsheepy',
  'sshhheeeepppp',
  'hola',
  'peesh',
  'ssshhheeeppp',
  'shep',
]
// console.log(countSheep('shep'))

tests.forEach((test) => {
  const result = countSheep(test)
  console.log(`- ${result}`)
})
