import type {
  AddToCartPayload,
  InitiateCheckoutPayload,
  PixelEvent,
  PurchasePayload,
  SearchPayload,
  ViewContentPayload,
} from "@/types/meta-pixel.types"

export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

const isBrowser = typeof window !== "undefined"

function createEventId(eventName: string) {
  const randomValue =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`

  return `zinnia.${eventName}.${randomValue}`
}

function getCookie(name: string) {
  if (!isBrowser) return undefined
  const match = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${name}=`))

  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : undefined
}

function fbq(
  command: string,
  eventName: string,
  params?: Record<string, unknown>,
  options?: Record<string, unknown>
) {
  if (!isBrowser) return
  if (typeof window.fbq !== "function") {
    if (process.env.NODE_ENV === "development") {
      console.warn("[Meta Pixel] fbq not initialized yet")
    }
    return
  }
  window.fbq(command, eventName, params, options)
}

function sendServerEvent(eventName: string, eventId: string, params?: Record<string, unknown>) {
  if (!isBrowser) return

  const body = JSON.stringify({
    event_name: eventName,
    event_id: eventId,
    event_source_url: window.location.href,
    custom_data: params || {},
    user_data: {
      fbp: getCookie("_fbp"),
      fbc: getCookie("_fbc"),
    },
  })

  fetch("/api/proxy/meta/events", {
    method: "POST",
    credentials: "include",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
    },
    body,
  }).catch((error) => {
    if (process.env.NODE_ENV === "development") {
      console.warn("[Meta Pixel] server event failed", error)
    }
  })
}

function track(eventName: PixelEvent | string, params?: Record<string, unknown>) {
  const eventId = createEventId(eventName)
  fbq("track", eventName, params, { eventID: eventId })
  sendServerEvent(eventName, eventId, params)
}

export function pageView() {
  track("PageView")
}

export function viewContent(params: ViewContentPayload) {
  track("ViewContent", params as unknown as Record<string, unknown>)
}

export function addToCart(params: AddToCartPayload) {
  track("AddToCart", params as unknown as Record<string, unknown>)
}

export function initiateCheckout(params: InitiateCheckoutPayload) {
  track("InitiateCheckout", params as unknown as Record<string, unknown>)
}

export function purchase(params: PurchasePayload) {
  track("Purchase", params as unknown as Record<string, unknown>)
}

export function search(params: SearchPayload) {
  track("Search", params as unknown as Record<string, unknown>)
}

export function trackCustom(event: string, params?: Record<string, unknown>) {
  track(event, params)
}
