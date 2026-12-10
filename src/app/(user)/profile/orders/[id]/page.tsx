import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft, Package, Truck, CheckCircle2, XCircle,
    Clock, MapPin, CreditCard, ChevronRight, Store
} from 'lucide-react';

import { getCurrentCustomer } from '@/actions/auth/auth';
import { getMyOrderDetailsAction } from '@/actions/order';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { getImageUrl } from '@/lib/utils';
import { getProductUrl } from '@/lib/urls';
import { privateRobots } from '@/lib/seo';

export const metadata: Metadata = {
    title: 'Order Details',
    description: 'View details of your order',
    robots: privateRobots,
    alternates: {
        canonical: '/profile/orders/[id]',
    },
};

function formatDate(date: string) {
    return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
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
            return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-none font-medium px-3 py-1"><CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />{status}</Badge>;
        case 'CANCELLED':
        case 'REFUNDED':
        case 'RETURNED':
            return <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-none font-medium px-3 py-1"><XCircle className="w-3.5 h-3.5 mr-1.5" />{status}</Badge>;
        case 'SHIPPED':
            return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-none font-medium px-3 py-1"><Truck className="w-3.5 h-3.5 mr-1.5" />{status}</Badge>;
        case 'PROCESSING':
        case 'CONFIRMED':
            return <Badge className="bg-sky-100 text-sky-800 hover:bg-sky-100 border-none font-medium px-3 py-1"><Package className="w-3.5 h-3.5 mr-1.5" />{status}</Badge>;
        default:
            return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none font-medium px-3 py-1"><Clock className="w-3.5 h-3.5 mr-1.5" />{status}</Badge>;
    }
}

export default async function OrderDetailsPage(props: { params: Promise<{ id: string }> }) {
    const customer = await getCurrentCustomer();
    if (!customer) {
        redirect('/auth/sign-in');
    }

    const { id } = await props.params;
    const result = await getMyOrderDetailsAction(id);

    if (!result.success || !result.data) {
        return (
            <div className="p-8 text-center text-red-500">
                <h1>Failed to load order</h1>
                <pre className="text-left bg-black/10 p-4 rounded mt-4 max-w-2xl mx-auto overflow-auto text-sm">
                    {JSON.stringify(result, null, 2)}
                </pre>
            </div>
        );
    }

    const order = result.data;
    const itemCount = order.order_items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

    return (
        <div className="max-w-4xl mx-auto pb-12">
            {/* Navigation & Header */}
            <div className="mb-8">
                <Link
                    href="/profile/orders"
                    className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground hover:underline mb-4 transition-colors"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Orders
                </Link>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
                            Order #{order.order_number}
                        </h1>
                        <p className="text-muted-foreground text-sm">
                            Placed on {formatDate(order.created_at)}
                        </p>
                    </div>
                    <div>
                        {getStatusBadge(order.status)}
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Main Content: Items & Summary */}
                <div className="md:col-span-2 space-y-6">
                    {/* Items Section */}
                    <section className="bg-card border rounded-xl overflow-hidden shadow-sm">
                        <div className="px-6 py-4 border-b bg-muted/40">
                            <h2 className="font-semibold text-lg flex items-center gap-2">
                                <Store className="h-5 w-5 text-muted-foreground" />
                                Items ordered ({itemCount})
                            </h2>
                        </div>
                        <div className="divide-y">
                            {order.order_items?.map((item) => {
                                const lineTotal = item.total ?? item.subtotal - (item.discount ?? 0);
                                // Creating a fallback slug, might want to check if real product URL is possible
                                const productSlug = item.product_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                                const productUrl = getProductUrl({ slug: productSlug });

                                return (
                                    <div key={item._id} className="p-6 flex flex-col sm:flex-row gap-5 hover:bg-muted/10 transition-colors">
                                        <Link href={productUrl} className="shrink-0 group">
                                            <div className="size-24 rounded-lg overflow-hidden border bg-background/50 relative">
                                                <img
                                                    src={getImageUrl(item.product_image)}
                                                    alt={item.product_name}
                                                    loading="lazy"
                                                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                        </Link>
                                        <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                                            <div>
                                                <Link href={productUrl} className="hover:underline">
                                                    <h3 className="font-semibold text-base line-clamp-2 leading-tight mb-1">
                                                        {item.product_name}
                                                    </h3>
                                                </Link>
                                                {item.variant_name && (
                                                    <p className="text-sm text-muted-foreground mb-2">Variant: {item.variant_name}</p>
                                                )}
                                                <div className="flex items-center text-sm text-muted-foreground">
                                                    <span className="font-medium text-foreground">{formatBDT(item.unit_price)}</span>
                                                    <span className="mx-2">×</span>
                                                    <span>{item.quantity}</span>
                                                </div>
                                            </div>
                                            <div className="text-left sm:text-right flex flex-col justify-end sm:justify-start">
                                                <span className="font-bold text-lg">{formatBDT(lineTotal)}</span>
                                                {item.discount && item.discount > 0 ? (
                                                    <span className="text-xs text-primary font-medium mt-1">Saved {formatBDT(item.discount)}</span>
                                                ) : null}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Payment Summary */}
                    <section className="bg-card border rounded-xl overflow-hidden shadow-sm">
                        <div className="px-6 py-4 border-b bg-muted/40">
                            <h2 className="font-semibold text-lg flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-muted-foreground" />
                                Payment Summary
                            </h2>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">{formatBDT(order.subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Shipping fee</span>
                                <span className="font-medium">{formatBDT(order.shipping_cost)}</span>
                            </div>
                            {order.discount > 0 && (
                                <div className="flex justify-between text-sm text-primary">
                                    <span>Discount</span>
                                    <span className="font-medium">-{formatBDT(order.discount)}</span>
                                </div>
                            )}
                            <Separator className="my-2" />
                            <div className="flex justify-between">
                                <span className="font-semibold text-base">Total</span>
                                <span className="font-bold text-xl">{formatBDT(order.total)}</span>
                            </div>
                        </div>
                        <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t text-sm">
                            <span className="text-muted-foreground flex items-center gap-2">
                                <CreditCard className="h-4 w-4" /> Payment Method
                            </span>
                            <span className="font-semibold">{order.payment_method} - <span className={order.payment_status === 'PAID' ? 'text-green-600' : 'text-amber-600'}>{order.payment_status}</span></span>
                        </div>
                    </section>
                </div>

                {/* Sidebar Context */}
                <div className="md:col-span-1 space-y-6">
                    {/* Order Status Timeline (Simplified) */}
                    <section className="bg-card border rounded-xl p-6 shadow-sm">
                        <h3 className="font-semibold text-lg mb-4">Status & Tracking</h3>
                        <div className="space-y-4">
                            {order.tracking_number && (
                                <div className="mb-4 p-3 bg-muted/40 rounded-lg border">
                                    <p className="text-xs text-muted-foreground mb-1">Tracking Number</p>
                                    <p className="font-mono font-medium text-foreground">{order.tracking_number}</p>
                                </div>
                            )}
                            {order.courier_name && (
                                <div className="mb-4">
                                    <p className="text-sm">Carrier: <span className="font-medium text-foreground">{order.courier_name}</span></p>
                                </div>
                            )}

                            <div className="relative pl-6 space-y-6 border-l-2 border-muted">
                                {/* Created */}
                                <div className="relative">
                                    <div className="absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                                    <p className="font-medium text-sm">Order Placed</p>
                                    <p className="text-xs text-muted-foreground">{formatDate(order.created_at)}</p>
                                </div>

                                {/* Processing/Confirmed / Shipped etc based on properties */}
                                {order.confirmed_at && (
                                    <div className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                                        <p className="font-medium text-sm">Confirmed</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(order.confirmed_at)}</p>
                                    </div>
                                )}

                                {order.shipped_at && (
                                    <div className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                                        <p className="font-medium text-sm">Shipped</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(order.shipped_at)}</p>
                                    </div>
                                )}

                                {order.delivered_at && (
                                    <div className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                                        <p className="font-medium text-sm">Delivered</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(order.delivered_at)}</p>
                                    </div>
                                )}

                                {order.completed_at && (
                                    <div className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full bg-green-500 ring-4 ring-background" />
                                        <p className="font-medium text-sm">Completed</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(order.completed_at)}</p>
                                    </div>
                                )}

                                {order.cancelled_at && (
                                    <div className="relative">
                                        <div className="absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full bg-red-500 ring-4 ring-background" />
                                        <p className="font-medium text-sm text-red-600">Cancelled</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(order.cancelled_at)}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Delivery Configuration */}
                    <section className="bg-card border rounded-xl p-6 shadow-sm">
                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-4">
                            <MapPin className="h-5 w-5 text-muted-foreground" />
                            Delivery Info
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Customer</p>
                                <p className="font-medium text-sm">{order.shipping_full_name}</p>
                                <p className="text-sm text-muted-foreground mt-0.5">{order.shipping_phone}</p>
                            </div>

                            <Separator />

                            <div>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Shipping Address</p>
                                <p className="text-sm text-foreground leading-relaxed">
                                    {order.shipping_address_line}
                                    <br />
                                    {[order.shipping_area, order.shipping_city, order.shipping_district].filter(Boolean).join(', ')}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Need Help? */}
                    <section className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                        <h3 className="font-semibold text-primary mb-2">Need help with your order?</h3>
                        <p className="text-sm text-muted-foreground mb-4">If you have any questions or issues simply contact our support team.</p>
                        <Link href="/contact" className="block w-full text-center">
                            <Button variant="outline" className="w-full bg-background">Contact Support</Button>
                        </Link>
                    </section>
                </div>
            </div>
        </div>
    );
}
