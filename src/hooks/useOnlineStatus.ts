import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('online', onChange)
  window.addEventListener('offline', onChange)
  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

function getIsOnline() {
  return navigator.onLine
}

function getServerIsOnline() {
  return true
}

export function useOnlineStatus(): boolean {
  return useSyncExternalStore(subscribe, getIsOnline, getServerIsOnline)
}
