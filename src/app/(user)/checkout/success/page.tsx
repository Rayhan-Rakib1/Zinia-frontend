import Link from "next/link";
import { ArrowRight, Check, Package, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Fraunces } from "next/font/google";
import { privateRobots } from "@/lib/seo";

const displayFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Order Confirmed",
  description: "Your Zinnia order has been placed successfully.",
  robots: privateRobots,
  alternates: {
    canonical: "/checkout/success",
  },
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;
  const orderNumber = params.order;

  return (
    <main className={`min-h-[calc(100vh-8rem)] bg-background ${displayFont.variable}`}>
      <div className="mx-auto max-w-[600px] px-4 py-10 md:py-16">
        <div className="flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-700">

          <div className="relative mb-8 flex size-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
            <div className="absolute inset-0 rounded-full bg-emerald-100 opacity-20" />
            <Check className="size-8" strokeWidth={2.5} />
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight text-foreground">
            Order confirmed
          </h1>

          <p className="mt-4 max-w-sm text-base text-muted-foreground leading-relaxed">
            Thank you for shopping with Zinnia. We&apos;ve received your order and are getting it ready for you.
          </p>

          {orderNumber && (
            <div className="mt-8 flex w-full max-w-xs flex-col items-center justify-center rounded-2xl border bg-card p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Order Reference</p>
              <div className="mt-2 text-xl font-medium tracking-tight text-foreground">
                {orderNumber}
              </div>
            </div>
          )}

          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            {orderNumber ? (
              <Button render={<Link href={`/track-order?order=${orderNumber}`} />} className="h-12 justify-center rounded-xl px-8 text-base shadow-sm transition-all active:scale-[0.98]">
                Track Order
                <ArrowRight className="ml-2 size-4" />
              </Button>
            ) : (
              <Button render={<Link href="/profile/orders" />} className="h-12 justify-center rounded-xl px-8 text-base shadow-sm transition-all active:scale-[0.98]">
                <Package className="mr-2 size-4" />
                View Orders
              </Button>
            )}

            <Button variant="outline" render={<Link href="/" />} className="h-12 justify-center rounded-xl px-8 text-base transition-all active:scale-[0.98]">
              <ShoppingBag className="mr-2 size-4" />
              Continue Shopping
            </Button>
          </div>

        </div>
      </div>
    </main>
  );
}
