export function onlyDigits(value: string) {
  return value.replace(/\D+/g, '')
}

// Applies CNJ mask: 0000000-00.0000.0.00.0000
export function maskCnj(input: string) {
  const v = onlyDigits(input).slice(0, 20)
  const parts = [
    v.slice(0, 7),
    v.slice(7, 9),
    v.slice(9, 13),
    v.slice(13, 14),
    v.slice(14, 16),
    v.slice(16, 20),
  ]
  let out = ''
  if (parts[0]) out += parts[0]
  if (parts[1]) out += '-' + parts[1]
  if (parts[2]) out += '.' + parts[2]
  if (parts[3]) out += '.' + parts[3]
  if (parts[4]) out += '.' + parts[4]
  if (parts[5]) out += '.' + parts[5]
  return out
}

export function isValidCnj(input: string) {
  const digits = onlyDigits(input)
  return digits.length === 20
}

