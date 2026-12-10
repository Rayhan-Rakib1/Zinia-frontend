"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Package, User } from "lucide-react";
import { cn } from "@/lib/utils";

const profileLinks = [
  {
    href: "/profile",
    label: "Profile",
    description: "Account details",
    icon: User,
  },
  {
    href: "/profile/orders",
    label: "Orders",
    description: "Purchase history",
    icon: Package,
  },
  {
    href: "/profile/address",
    label: "Address",
    description: "Delivery details",
    icon: MapPin,
  },
];

export function ProfileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="bg-[#f8f6f3] px-4 pb-10 pt-5 sm:px-6 sm:py-8 lg:px-10 xl:px-12 lg:py-10">
      <div className="mx-auto grid max-w-7xl gap-4 sm:gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm">
            <div className="border-b border-border/70 px-4 py-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">My Account</p>
              <h1 className="mt-1 text-lg font-bold leading-tight text-foreground">Profile Center</h1>
            </div>
            <nav className="grid grid-cols-2 gap-2 p-2 lg:grid-cols-1" aria-label="Profile navigation">
              {profileLinks.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/profile"
                    ? pathname === item.href
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex min-h-16 items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="min-w-0">
                      <span className="block font-semibold">{item.label}</span>
                      <span className={cn("block text-xs leading-tight", isActive ? "text-primary-foreground/75" : "text-muted-foreground")}>
                        {item.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
