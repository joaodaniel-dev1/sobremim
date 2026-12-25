export function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('r27:' + key)) ?? fallback
  } catch {
    return fallback
  }
}
export function save(key, value) {
  try {
    localStorage.setItem('r27:' + key, JSON.stringify(value))
  } catch {
    /* sem armazenamento */
  }
}
