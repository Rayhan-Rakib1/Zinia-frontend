interface Window {
  fbq?: (
    command: string,
    eventName: string,
    params?: Record<string, unknown>,
    options?: Record<string, unknown>
  ) => void
}
