export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function cpfFake() {
  const n = () => randInt(0, 9)
  return `${n()}${n()}${n()}.${n()}${n()}${n()}.${n()}${n()}${n()}-${n()}${n()}`
}

export function cnpjFake() {
  const n = () => randInt(0, 9)
  return `${n()}${n()}.${n()}${n()}${n()}.${n()}${n()}${n()}/0001-${n()}${n()}`
}

export function phoneBr() {
  return `(11) 9${randInt(1000, 9999)}-${randInt(1000, 9999)}`
}

export function cnjFake() {
  // 0000000-00.0000.0.00.0000
  const part = (len: number) => Array.from({ length: len }, () => randInt(0, 9)).join('')
  return `${part(7)}-${part(2)}.${part(4)}.${part(1)}.${part(2)}.${part(4)}`
}

