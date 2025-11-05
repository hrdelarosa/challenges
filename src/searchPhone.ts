function searchPhone(phones: number[], target: number): number {
  let index = 0
  let end = phones.length - 1

  while (index <= end) {
    let mid = Math.floor((index + end) / 2)

    if (phones[mid] === target) return mid
    else if (phones[mid] < target) index = mid + 1
    else if (phones[mid] > target) end = mid - 1
  }

  return -1
}

// Pruebas de la función
const phones = [1001, 1002, 1005, 1008, 1010, 1015, 1020]
const tests = [1008, 1001, 1020, 9999, 1008, 1015]

tests.forEach((test) => {
  const result = searchPhone(phones, test)
  console.log(`- ${result}`)
})
