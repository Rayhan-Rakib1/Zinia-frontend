import type { MetadataRoute } from "next";
import { axiosInstance } from "@/lib/api/axios";
import type { ApiResponse } from "@/lib/api/axios";
import type { Product } from "@/types/api/product.types";
import type { Category } from "@/types/api/category.types";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

const SHOP_PREFIX = "/shop";
const SITE_LAST_MODIFIED = new Date("2026-06-03T00:00:00.000+06:00");

interface StaticPage {
  path: string;
  priority: MetadataRoute.Sitemap[number]["priority"];
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified?: Date;
}

const staticPages: StaticPage[] = [
  { path: "", priority: 1.0, changeFrequency: "daily", lastModified: SITE_LAST_MODIFIED },
  { path: "/shop", priority: 0.9, changeFrequency: "daily", lastModified: SITE_LAST_MODIFIED },
  { path: "/about", priority: 0.5, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/size-guide", priority: 0.6, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/shipping", priority: 0.5, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/returns", priority: 0.4, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/refund", priority: 0.4, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/track-order", priority: 0.4, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly", lastModified: SITE_LAST_MODIFIED },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly", lastModified: SITE_LAST_MODIFIED },
];

function buildCategoryUrlPath(
  categoryMap: Map<string, Category>,
  cat: Category,
): string[] {
  const path: string[] = [];
  let current: Category | undefined = cat;

  while (current) {
    path.unshift(current.slug);
    if (current.parent_id) {
      current = categoryMap.get(current.parent_id);
    } else {
      break;
    }
  }

  return path;
}

function flattenCategories(categories: Category[]): Category[] {
  const flat: Category[] = [];

  function walk(list: Category[]) {
    for (const cat of list) {
      flat.push(cat);
      if (cat.children?.length) {
        walk(cat.children);
      }
    }
  }

  walk(categories);
  return flat;
}

function getProductImages(product: Product): string[] {
  return [...new Set([product.meta_image, ...(product.images || [])].filter(Boolean) as string[])]
    .slice(0, 6)
    .map(absoluteUrl);
}

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  function addEntry(entry: MetadataRoute.Sitemap[number]) {
    entries.set(entry.url, entry);
  }

  for (const page of staticPages) {
    addEntry({
      url: `${SITE_URL}${page.path}`,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      lastModified: page.lastModified,
    });
  }

  try {
    const [categoryRes, productRes] = await Promise.allSettled([
      axiosInstance.get<ApiResponse<Category[]>>("/category"),
      axiosInstance.get<
        ApiResponse<Product[]> & { meta?: { total?: number } }
      >("/product", {
        params: { status: "ACTIVE", limit: 50000, page: 1 },
      }),
    ]);

    if (categoryRes.status === "fulfilled") {
      const categories = categoryRes.value.data.data || [];
      const flatCategories = flattenCategories(categories);
      const categoryMap = new Map(flatCategories.map((category) => [category._id, category]));

      for (const cat of flatCategories) {
        if (!cat.is_active) continue;

        const slugPath = buildCategoryUrlPath(categoryMap, cat);
        const url =
          slugPath.length > 0
            ? `${SHOP_PREFIX}/${slugPath.join("/")}`
            : SHOP_PREFIX;

        addEntry({
          url: `${SITE_URL}${url}`,
          changeFrequency: "weekly",
          priority: 0.7,
          lastModified: cat.updated_at
            ? new Date(cat.updated_at)
            : undefined,
        });
      }
    }

    if (productRes.status === "fulfilled") {
      const products = productRes.value.data.data || [];

      for (const product of products) {
        const categoryPath = product.category_path?.length
          ? product.category_path.map((c) => c.slug)
          : product.category?.slug
            ? [product.category.slug]
            : [];

        const url = `${SHOP_PREFIX}/${[...categoryPath, product.slug].filter(Boolean).join("/")}`;

        addEntry({
          url: `${SITE_URL}${url}`,
          changeFrequency: "weekly",
          priority: 0.8,
          lastModified: product.updated_at
            ? new Date(product.updated_at)
            : undefined,
          images: getProductImages(product),
        });
      }
    }
  } catch (error) {
    console.error("Sitemap generation error:", error);
  }

  return Array.from(entries.values());
}
