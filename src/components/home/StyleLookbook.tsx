import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { getCategoryUrl, getShopUrl } from "@/lib/urls";
import { cn, getImageUrl } from "@/lib/utils";
import type { Banner } from "@/types/api/banner.types";

const lookbookSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lookbook-serif",
});

type LookbookItem = {
  href: string;
  image: string;
  image_desktop?: string | null;
  alt: string;
  eyebrow: string;
  title: string[];
  action: string;
  layoutClass: string;
  contentClass?: string;
  imageClass?: string;
  priority?: boolean;
};

type StyleLookbookProps = {
  banners?: Banner[];
};

const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    href: getCategoryUrl(["women"]),
    image: "/images/lookbook/image1.png",
    alt: "Elegant saree collection lookbook banner",
    eyebrow: "Sarees",
    title: ["Timeless", "Elegance"],
    action: "Explore Collection",
    layoutClass: "lg:row-span-2",
    contentClass: "lg:bottom-[74px]",
    imageClass: "object-[center_44%]",
    priority: true,
  },
  {
    href: getCategoryUrl(["women-clothing"]),
    image: "/images/lookbook/image2.png",
    alt: "Salwar kameez collection lookbook banner",
    eyebrow: "Salwar Kameez",
    title: ["Grace in Every", "Thread"],
    action: "Shop Now",
    layoutClass: "",
    imageClass: "object-[center_43%]",
  },
  {
    href: getCategoryUrl(["accessories"]),
    image: "/images/lookbook/image3.png",
    alt: "Accessories collection lookbook banner",
    eyebrow: "Accessories",
    title: ["Finishing", "Touches"],
    action: "Shop Accessories",
    layoutClass: "",
    imageClass: "object-[center_42%]",
  },
  {
    href: getCategoryUrl(["women-clothing"]),
    image: "/images/lookbook/image4.png",
    alt: "Kurti collection lookbook banner",
    eyebrow: "Kurtis",
    title: ["Everyday", "Chic"],
    action: "Explore Collection",
    layoutClass: "",
    imageClass: "object-[center_42%]",
  },
  {
    href: getCategoryUrl(["men"]),
    image: "/images/lookbook/image5.png",
    alt: "Men ethnic fashion collection lookbook banner",
    eyebrow: "Men",
    title: ["Effortless", "Style"],
    action: "Shop Men",
    layoutClass: "",
    imageClass: "object-[center_40%]",
  },
];

const splitTitle = (title?: string | null) => {
  if (!title?.trim()) return undefined;

  const words = title.trim().split(/\s+/);
  if (words.length <= 2) return [title.trim()];

  const midpoint = Math.ceil(words.length / 2);
  return [words.slice(0, midpoint).join(" "), words.slice(midpoint).join(" ")];
};

const buildLookbookItems = (banners?: Banner[]) => {
  const validBanners = banners?.filter((banner) => banner.image) ?? [];

  if (!validBanners.length) return LOOKBOOK_ITEMS;

  return validBanners.map((banner, index) => {
    const fallbackItem = LOOKBOOK_ITEMS[index % LOOKBOOK_ITEMS.length];

    return {
      ...fallbackItem,
      href: banner.link || fallbackItem.href,
      image: banner.image,
      image_desktop: banner.image_desktop,
      alt: banner.title || fallbackItem.alt,
      eyebrow: banner.title || fallbackItem.eyebrow,
      title: splitTitle(banner.title) || fallbackItem.title,
      priority: index === 0,
    };
  });
};

export default function StyleLookbook({ banners }: StyleLookbookProps) {
  const lookbookItems = buildLookbookItems(banners);

  return (
    <section
      aria-labelledby="style-lookbook-heading"
      className={cn(
        lookbookSerif.variable,
        "relative overflow-hidden bg-[#fdfcfb] px-6 py-9 text-[#242120] sm:px-8 sm:py-10 lg:px-12 xl:px-[120px]"
      )}
    >
      <div className="mx-auto max-w-[1460px]">
        <div className="mb-8 flex flex-col items-center text-center sm:mb-9">
          <p className="text-[13px] font-bold uppercase leading-none tracking-[0.34em] text-[#a67345]">
            Style Gallery
          </p>
          <h2
            id="style-lookbook-heading"
            className="mt-4 font-[family-name:var(--font-lookbook-serif)] text-[46px] font-semibold leading-[0.9] tracking-normal text-[#252221] sm:text-[58px] lg:text-[52px] xl:text-[60px]"
          >
            Zinnia Lookbook
          </h2>
          <p className="mt-3 text-[15px] font-medium leading-6 text-[#7d7a77] sm:text-base">
            Style inspiration from our latest collections
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:auto-rows-[360px] lg:grid-cols-[0.92fr_1fr_1.03fr]">
          {lookbookItems.map((item, index) => (
            <Link
              key={`${item.image}-${index}`}
              href={item.href}
              className={cn(
                "group relative block min-h-[360px] overflow-hidden rounded-[13px] bg-[#b99c7e] shadow-[0_18px_45px_rgba(69,45,28,0.08)] outline outline-1 outline-black/[0.03] sm:min-h-[400px] lg:min-h-0",
                item.layoutClass
              )}
            >
              <picture>
                {item.image_desktop ? (
                  <source media="(max-width: 768px)" srcSet={getImageUrl(item.image)} />
                ) : null}
                <Image
                  src={getImageUrl(item.image_desktop || item.image)}
                  alt={item.alt}
                  fill
                  priority={item.priority}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={cn(
                    "object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.035]",
                    item.imageClass
                  )}
                />
              </picture>

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,12,8,0.03)_0%,rgba(18,12,8,0.07)_48%,rgba(12,9,7,0.42)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_96%,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.13)_38%,rgba(0,0,0,0)_76%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(76,42,20,0.12)_0%,rgba(76,42,20,0.035)_52%,rgba(255,255,255,0.025)_100%)] mix-blend-multiply" />

              <div
                className={cn(
                  "absolute inset-x-8 bottom-8 z-10 text-white sm:inset-x-9 sm:bottom-9",
                  item.contentClass
                )}
              >
                {/* <span className="block text-[11px] font-extrabold uppercase leading-none tracking-[0.28em] text-white/78 drop-shadow-sm">
                  {item.eyebrow}
                </span> */}
                <h3 className="mt-4 font-[family-name:var(--font-lookbook-serif)] text-[42px] font-semibold leading-[0.86] tracking-normal text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.22)] sm:text-[47px] lg:text-[43px] xl:text-[48px]">
                  {item.title.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                <span className="mt-5 block h-px w-[54px] bg-white/80" />
                <span className="mt-4 inline-flex items-center gap-8 text-[15px] font-bold leading-none text-white drop-shadow-sm transition-transform duration-300 group-hover:translate-x-1">
                  {item.action}
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.9} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:mt-9">
          <Link
            href={getShopUrl()}
            className="group inline-flex h-[50px] min-w-[276px] items-center justify-center gap-5 rounded-full border border-[#d1ad8e] bg-white/48 px-8 text-[15px] font-extrabold leading-none text-[#996537] shadow-[0_12px_28px_rgba(92,57,31,0.04)] transition-colors hover:border-[#b6855a] hover:bg-white"
          >
            View All Collections
            <ArrowRight
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.9}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
