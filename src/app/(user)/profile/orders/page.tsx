import { redirect } from 'next/navigation';
import { getCurrentCustomer } from '@/actions/auth/auth';
import { Metadata } from 'next';
import Link from 'next/link';
import { Package, ShoppingBag, ArrowRight, ChevronRight, Store, Clock, CheckCircle2, Truck, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getCategoryUrl, getShopUrl } from '@/lib/urls';
import { getMyOrdersAction } from '@/actions/order';
import { getImageUrl } from '@/lib/utils';
import type { Order } from '@/types/api/order.types';
import { privateRobots } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'My Orders',
  description: 'View your order history and track shipments',
  robots: privateRobots,
  alternates: {
    canonical: '/profile/orders',
  },
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

function formatBDT(amount: number) {
  return `BDT ${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'DELIVERED':
    case 'COMPLETED':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-none font-medium px-2.5 py-0.5 whitespace-nowrap"><CheckCircle2 className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />{status}</Badge>;
    case 'CANCELLED':
    case 'REFUNDED':
    case 'RETURNED':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-none font-medium px-2.5 py-0.5 whitespace-nowrap"><XCircle className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />{status}</Badge>;
    case 'SHIPPED':
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-none font-medium px-2.5 py-0.5 whitespace-nowrap"><Truck className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />{status}</Badge>;
    case 'PROCESSING':
    case 'CONFIRMED':
      return <Badge className="bg-sky-100 text-sky-800 hover:bg-sky-100 border-none font-medium px-2.5 py-0.5 whitespace-nowrap"><Package className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />{status}</Badge>;
    default:
      return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none font-medium px-2.5 py-0.5 whitespace-nowrap"><Clock className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />{status}</Badge>;
  }
}

export default async function OrdersPage() {
  const customer = await getCurrentCustomer();

  if (!customer) {
    redirect('/auth/sign-in');
  }

  const ordersResult = await getMyOrdersAction();
  const orders: Order[] = ordersResult.success ? ordersResult.data : [];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Purchases</p>
            <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">My Orders</h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
            </p>
          </div>
          <Link href={getShopUrl()} className="hidden shrink-0 sm:block">
            <Button variant="outline" className="gap-2">
              <ShoppingBag className="h-4 w-4" />
              Shop More
            </Button>
          </Link>
        </div>
      </div>

      {/* Orders Content */}
      {orders.length === 0 ? (
        <div className="rounded-xl border border-black/10 bg-white px-5 py-14 text-center shadow-sm">
          <div className="flex justify-center mb-6">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Package className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-3">
            No orders yet
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            You haven&apos;t placed any orders yet. Start shopping to see your order history here.
          </p>
          <Link href={getShopUrl()}>
            <Button className="gap-2">
              <ShoppingBag className="h-4 w-4" />
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const itemCount = order.order_items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

            return (
              <article key={order._id} className="group overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="border-b border-border/70 bg-white p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Order Placed</p>
                      <p className="mt-1 text-sm font-bold text-foreground">{formatDate(order.created_at)}</p>
                    </div>
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-8">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Total</p>
                      <p className="mt-1 text-sm font-bold">{formatBDT(order.total)}</p>
                    </div>
                    <div className="hidden sm:block w-px h-8 bg-border"></div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Order #</p>
                      <p className="mt-1 truncate text-sm font-bold">{order.order_number}</p>
                    </div>
                    <div className="hidden sm:block w-px h-8 bg-border"></div>
                    <div className="hidden sm:block">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Items</p>
                      <p className="mt-1 text-sm font-bold">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
                    </div>
                  </div>
                </div>

                {/* Order Items Preview */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-4">
                    {/* Display up to 3 item images */}
                    <div className="isolate flex -space-x-2.5">
                      {order.order_items?.slice(0, 3).map((item, index) => (
                        <div key={item._id} className="relative size-14 overflow-hidden rounded-lg border border-border/80 bg-secondary shadow-sm sm:size-20" style={{ zIndex: 10 - index }}>
                          <img
                            src={getImageUrl(item.product_image)}
                            alt={item.product_name}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ))}
                      {(order.order_items?.length || 0) > 3 && (
                        <div className="relative z-0 flex size-14 items-center justify-center overflow-hidden rounded-lg border bg-muted/80 shadow-sm sm:size-20">
                          <span className="text-sm font-medium text-muted-foreground">
                            +{(order.order_items?.length || 0) - 3}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold">
                        {order.order_items?.[0]?.product_name}
                        {(order.order_items?.length || 0) > 1 && <span className="text-muted-foreground font-normal"> and {(order.order_items?.length || 0) - 1} more item{(order.order_items?.length || 0) > 2 ? 's' : ''}</span>}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <Store className="w-3.5 h-3.5" />
                        {itemCount} {itemCount === 1 ? 'item' : 'items'}
                      </p>
                    </div>
                  </div>

                  <Link href={`/profile/orders/${order._id}`} className="mt-4 block">
                    <Button variant="outline" className="h-10 w-full items-center justify-between border-primary/40 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground sm:w-auto sm:px-4">
                      View Order Details
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Empty State - Quick Links */}
      {orders.length === 0 && (
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
            Start Your Shopping Journey
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <Link href={getCategoryUrl(["sarees"])} className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors h-full">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Sarees</h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Explore our handcrafted collection
                </p>
              </div>
            </Link>

            <Link href={getCategoryUrl(["salwar-kameez"])} className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors h-full">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Salwar Kameez</h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Modern traditional designs
                </p>
              </div>
            </Link>

            <Link href={getCategoryUrl(["festive-wear"])} className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors h-full">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Festive Collection</h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Perfect for celebrations
                </p>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
