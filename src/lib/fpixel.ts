export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID

export const pageview = () => {
  if (typeof window.fbq !== "function") return
  window.fbq("track", "PageView")
}

export const event = (name: string, options?: Record<string, unknown>) => {
  if (typeof window.fbq !== "function") return
  window.fbq("track", name, options)
}
