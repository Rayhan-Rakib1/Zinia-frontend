import Link from "next/link";
import Image from "next/image";
import { Headphones, Mail, MapPin, Clock } from "lucide-react";
import { getFeaturedCategories } from "@/actions/categories/get-featured-categories";
import { getCategoryUrl } from "@/lib/urls";
import {
  BUSINESS_ADDRESS,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";
import { FacebookIcon, InstagramIcon } from "@/components/social-icons";

async function getFooterFeaturedCategories() {
  const result = await getFeaturedCategories(false);

  if (!result.success) return [];

  return result.data.filter((category) => category.is_active);
}

const footerLinks = {
  customerCare: [
    { label: "Contact Us", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
    { label: "Delivery & Shipping", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Refund Policy", href: "/refund" },
    { label: "Size Guide", href: "/size-guide" },
  ],
  policies: [
    { label: "About Us", href: "/about" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy & Cookie Policy", href: "/privacy-policy" },
    { label: "Payment Methods", href: "/payment-methods" },
    { label: "Complaint Resolution", href: "/complaint-resolution" },
    { label: "Business Information", href: "/business-info" },
  ],
};


export async function Footer() {
  const featuredCategories = await getFooterFeaturedCategories();
  const shopConnectLinks = featuredCategories.map((category) => ({
    label: category.name,
    href: getCategoryUrl([category.slug]),
  }));

  return (
    <footer className="border-t border-border bg-white pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 xl:px-12">

        <div className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Zinnia home" className="mb-4 inline-flex items-center gap-2">
              <span className="relative flex size-10">
                <Image
                  src="/images/zinnia-logo.png"
                  alt="Zinnia"
                  fill
                  sizes="40px"
                  className="scale-[1.28] object-contain"
                />
              </span>
              <span className="text-xl font-bold tracking-tight text-foreground">Zinnia</span>
            </Link>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Online fashion for shoppers across Bangladesh, with sarees, salwar kameez, kurtis, panjabi, and everyday clothing selected for simple shopping and reliable support.
            </p>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <a href={SUPPORT_MAILTO} className="flex items-center gap-2 transition-colors hover:text-primary">
                <Mail className="size-4" aria-hidden="true" />
                {SUPPORT_EMAIL}
              </a>
              <a href={SUPPORT_PHONE_HREF} className="flex items-center gap-2 transition-colors hover:text-primary">
                <Headphones className="size-4" aria-hidden="true" />
                {SUPPORT_PHONE_DISPLAY}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" />
                {BUSINESS_ADDRESS}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="size-4" aria-hidden="true" />
                {SUPPORT_HOURS}
              </p>
            </div>
          </div>

          <FooterColumn title="Customer Care" items={footerLinks.customerCare} />
          <FooterColumn title="Policies" items={footerLinks.policies} />
          <div>
            {shopConnectLinks.length > 0 ? (
              <FooterColumn title="Shop & Connect" items={shopConnectLinks} />
            ) : (
              <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground">Shop &amp; Connect</h2>
            )}
            <div className="mt-5 flex items-center gap-3">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Zinnia on Facebook" className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <FacebookIcon className="size-4" aria-hidden="true" />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Zinnia on Instagram" className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <InstagramIcon className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Zinnia. All rights reserved.</p>
          <p>Cash on Delivery available for eligible orders.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: Array<{ label: string; href: string }> }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground">{title}</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
