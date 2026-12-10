"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, CircleAlert, Loader2, Package, Search } from "lucide-react";

import { trackGuestOrderAction, type TrackGuestOrderState } from "@/actions/order/track-guest-order";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn, formatCurrency, getImageUrl } from "@/lib/utils";
import type { Order } from "@/types/api/order.types";

const TRACK_DISPLAY_CLASS = "font-[family-name:var(--font-track-display)]";
const INITIAL_STATE = {
  phase: "idle",
  message: "",
  order: null,
} satisfies TrackGuestOrderState;

const TRACKING_STEPS = [
  { field: "created_at", key: "PENDING", label: "Placed" },
  { field: "confirmed_at", key: "CONFIRMED", label: "Confirmed" },
  { field: "processing_at", key: "PROCESSING", label: "Processing" },
  { field: "shipped_at", key: "SHIPPED", label: "Shipped" },
  { field: "delivered_at", key: "DELIVERED", label: "Delivered" },
  { field: "completed_at", key: "COMPLETED", label: "Completed" },
] as const;

type TrackingStepField = (typeof TRACKING_STEPS)[number]["field"];
type OrderItemSnapshot = NonNullable<Order["order_items"]>[number];
type TrackableOrderStatus = (typeof TRACKING_STEPS)[number]["key"];
const TRACKABLE_ORDER_STATUSES = TRACKING_STEPS.map((step) => step.key);

function toTitleCase(value: string) {
  return value.split(/[\s_-]+/).filter(Boolean).map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(" ");
}

function formatDate(value?: string | null) {
  if (!value) return "Waiting";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
    timeZoneName: "short",
  }).format(new Date(value));
}

function getOrderItems(order: Order) { return order.order_items ?? []; }
function getItemCount(order: Order) { const items = getOrderItems(order); return order.item_count ?? items.reduce((sum, item) => sum + item.quantity, 0); }
function getShippingAddress(order: Order) { return [order.shipping_address_line, order.shipping_area, order.shipping_city, order.shipping_district].filter(Boolean).join(", "); }

function isTrackableOrderStatus(status: string): status is TrackableOrderStatus {
  return (TRACKABLE_ORDER_STATUSES as string[]).includes(status);
}

function getTimelineProgress(order: Order) {
  const sequence = TRACKABLE_ORDER_STATUSES;
  const normalizedStatus = order.status.toUpperCase();
  const statusIndex = isTrackableOrderStatus(normalizedStatus) ? sequence.indexOf(normalizedStatus) : -1;
  const timestamps = [order.created_at, order.confirmed_at, order.processing_at, order.shipped_at, order.delivered_at, order.completed_at].filter(Boolean).length - 1;
  return Math.max(statusIndex, timestamps);
}

function StatusBadge({ status, type = "status" }: { status: string, type?: "status" | "payment" }) {
  const normalized = status.toUpperCase();
  let tone = "bg-stone-100 text-stone-700";

  if (type === "status") {
    if (["PENDING"].includes(normalized)) tone = "bg-amber-100 text-amber-800";
    else if (["CONFIRMED"].includes(normalized)) tone = "bg-sky-100 text-sky-800";
    else if (["PROCESSING"].includes(normalized)) tone = "bg-indigo-100 text-indigo-800";
    else if (["SHIPPED"].includes(normalized)) tone = "bg-cyan-100 text-cyan-800";
    else if (["DELIVERED", "COMPLETED"].includes(normalized)) tone = "bg-emerald-100 text-emerald-800";
    else if (["CANCELLED", "RETURNED", "REFUNDED"].includes(normalized)) tone = "bg-rose-100 text-rose-800";
  } else {
    if (["PAID"].includes(normalized)) tone = "bg-emerald-100 text-emerald-800";
    else if (["UNPAID"].includes(normalized)) tone = "bg-amber-100 text-amber-800";
    else if (["FAILED"].includes(normalized)) tone = "bg-rose-100 text-rose-800";
  }

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider", tone)}>
      {toTitleCase(status)}
    </span>
  );
}

function TimelineCard({ order }: { order: Order }) {
  const progress = getTimelineProgress(order);
  const specialStatus = ["CANCELLED", "RETURNED", "REFUNDED"].includes(order.status.toUpperCase());

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className={`${TRACK_DISPLAY_CLASS} text-xl font-medium`}>Delivery Status</h3>
        <StatusBadge status={order.status} />
      </div>

      {specialStatus && (
        <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          This order is currently {order.status.toLowerCase()}. Please contact support if you need assistance.
        </div>
      )}

      <div className="relative flex justify-between gap-2 overflow-hidden px-2 pt-2 pb-4 before:absolute before:left-6 before:right-6 before:top-5 before:h-0.5 before:-translate-y-1/2 before:bg-muted sm:px-4 sm:before:left-10 sm:before:right-10 overflow-x-auto">
        {TRACKING_STEPS.map((step, index) => {
          const isComplete = index <= progress;
          const isActive = index === progress;
          const date = order[step.field];

          return (
            <div key={step.key} className="relative z-10 flex min-w-[72px] flex-col items-center gap-2">
              <div className={cn(
                "flex size-6 sm:size-8 items-center justify-center rounded-full border-2 bg-background text-xs font-bold transition-colors",
                isComplete ? "border-primary bg-primary text-primary-foreground" : "border-muted text-muted-foreground",
                isActive && "ring-4 ring-primary/20",
              )}>
                {index + 1}
              </div>
              <div className="text-center">
                <p className={cn("text-[11px] sm:text-xs font-medium", isComplete ? "text-foreground" : "text-muted-foreground")}>{step.label}</p>
                {date && <p className="mt-0.5 text-[10px] text-muted-foreground">{formatDate(date)}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OrderDetails({ label, value, emphasis = false }: { label: string, value: ReactNode, emphasis?: boolean }) {
  return (
    <div className="flex justify-between py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("font-medium", emphasis && "font-semibold text-base")}>{value}</span>
    </div>
  );
}

function OrderSuccessState({ order }: { order: Order }) {
  const items = getOrderItems(order);
  const address = getShippingAddress(order);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <TimelineCard order={order} />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <h3 className={`${TRACK_DISPLAY_CLASS} mb-6 text-xl font-medium`}>Order Items</h3>
          <div className="space-y-4">
            {items.length > 0 ? items.map((item) => (
              <div key={item._id} className="flex gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-muted">
                  <Image src={getImageUrl(item.product_image)} alt={item.product_name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-center min-w-0">
                  <p className="truncate text-sm font-medium">{item.product_name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Qty: {item.quantity} {item.variant_name ? `· ${item.variant_name}` : ""}
                  </p>
                </div>
                <div className="flex items-center text-sm font-medium">
                  {formatCurrency(item.total ?? (item.subtotal - (item.discount ?? 0)))}
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground">No items available.</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className={`${TRACK_DISPLAY_CLASS} text-xl font-medium`}>Summary</h3>
              <StatusBadge status={order.payment_status} type="payment" />
            </div>
            <div className="divide-y divide-border/50">
              <OrderDetails label="Subtotal" value={formatCurrency(order.subtotal)} />
              <OrderDetails label="Shipping" value={formatCurrency(order.shipping_cost)} />
              {order.discount > 0 && <OrderDetails label="Discount" value={`-${formatCurrency(order.discount)}`} />}
              <OrderDetails label="Total" value={formatCurrency(order.total)} emphasis />
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h3 className={`${TRACK_DISPLAY_CLASS} mb-4 text-xl font-medium`}>Destination</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <p className="font-medium text-foreground">{order.shipping_full_name}</p>
              <p>{order.shipping_phone}</p>
              <p className="pt-2">{address}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center shadow-sm animate-in fade-in zoom-in-95 duration-300">
      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
        <CircleAlert className="size-6" />
      </div>
      <h3 className={`${TRACK_DISPLAY_CLASS} mb-2 text-2xl font-medium text-rose-900`}>Order not found</h3>
      <p className="text-sm text-rose-700">
        {message || "We couldn't verify this order. Please check the details and try again."}
      </p>
      <Link href="/contact" className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-white px-6 text-sm font-medium text-rose-600 shadow-sm transition-colors hover:bg-rose-50 border border-rose-200">
        Contact Support
      </Link>
    </div>
  );
}

export function TrackOrderClient() {
  const [state, formAction, isPending] = useActionState(trackGuestOrderAction, INITIAL_STATE);
  const [orderReference, setOrderReference] = useState("");
  const [phone, setPhone] = useState("");
  const resultRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (state.phase === "idle") return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state.phase]);

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-background">
      <div className="mx-auto max-w-[800px] px-4 py-8 md:py-16">

        <div className="mb-10 text-center">
          <h1 className={`${TRACK_DISPLAY_CLASS} text-4xl font-normal tracking-tight md:text-5xl`}>
            Track your order
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground md:text-base">
            Enter your order number along with the phone number used at checkout to see real-time updates.
          </p>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-sm ring-1 ring-border/50 sm:p-8">
          <form action={formAction} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <Label htmlFor="order_reference" className="text-sm font-medium text-foreground">
                  Order Number
                </Label>
                <Input
                  id="order_reference"
                  name="order_reference"
                  type="text"
                  value={orderReference}
                  onChange={(event) => setOrderReference(event.target.value)}
                  autoComplete="off"
                  required
                  placeholder="e.g. ZN-260520-ABCD"
                  className="h-12 rounded-xl bg-secondary/30 transition-colors focus-visible:bg-background"
                />
              </div>

              <div className="space-y-2.5">
                <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  autoComplete="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  className="h-12 rounded-xl bg-secondary/30 transition-colors focus-visible:bg-background"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-xl text-base shadow-sm transition-all active:scale-[0.98]"
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 size-5 animate-spin" />
                  Verifying...
                </>
              ) : "Track Status"}
            </Button>
          </form>
        </div>

        <div ref={resultRef} className="mt-8" aria-live="polite">
          {state.phase === "success" && state.order ? (
            <OrderSuccessState order={state.order} />
          ) : state.phase === "error" ? (
            <OrderErrorState message={state.message} />
          ) : null}
        </div>

      </div>
    </div>
  );
}
