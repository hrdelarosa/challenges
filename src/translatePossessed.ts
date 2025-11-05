export function translatePossessed(message: string): string {
  if (message.trim() === '') return ''

  const messageSplit = message.split(' ')
  let messageTranslate = message

  for (let i = 0; i < messageSplit.length; i++) {
    if (messageSplit[i] === '') continue
    else if (messageSplit[i].length !== 1) {
      messageTranslate = messageTranslate.replace(
        messageSplit[i],
        messageSplit[i].split('').toReversed().join('')
      )
    }
  }

  return messageTranslate
}

// Pruebas de la función
const tests = [
  'i yojne gnihctaw uoy',
  'siht si gnorw',
  '     ',
  'dooG secitcarP',
  '  dlrow eht  ',
]

tests.forEach((test) => {
  const result = translatePossessed(test)
  console.log(`- ${result}`)
})
