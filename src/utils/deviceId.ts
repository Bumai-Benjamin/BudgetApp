export function getOrCreateDeviceId(): string {
  // backend removed: keep a stable local id for non-network features
  try {
    let id = localStorage.getItem('deviceId')
    if (!id) {
      id = 'local-' + (Date.now().toString(36) + Math.random().toString(36).slice(2))
      localStorage.setItem('deviceId', id)
    }
    return id
  } catch {
    return 'local-unknown'
  }
}
