/**
 * CONTAINER COMPONENT - USAGE GUIDE & EXAMPLES
 *
 * This file demonstrates industry-standard patterns for using the Container component
 * to maintain consistent spacing across your Next.js application.
 */

import { Container } from "@/components/shared/Container"

// ============================================================================
// 1. PAGE LEVEL USAGE - Most Common
// ============================================================================

/**
 * Standard Page Layout
 * Use this pattern for 90% of your pages
 */
export function StandardPageExample() {
  return (
    <main className="min-h-screen bg-background">
      <Container>
        <h1>Page Title</h1>
        <p>Page content with consistent padding</p>
      </Container>
    </main>
  )
}

/**
 * Page with Vertical Spacing
 * Add vertical spacing using className utility classes
 */
export function PageWithVerticalSpacing() {
  return (
    <main className="min-h-screen bg-background">
      <Container className="py-8 md:py-12 lg:py-16">
        <h1>Page Title</h1>
        <p>Content with vertical spacing</p>
      </Container>
    </main>
  )
}

// ============================================================================
// 2. MULTI-SECTION PAGES
// ============================================================================

/**
 * Page with Multiple Sections
 * Each section gets its own Container for consistent spacing
 */
export function MultiSectionPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-12 bg-primary/5">
        <Container className="py-8">
          <h1>Hero Section</h1>
          <p>Hero content</p>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <Container className="py-8">
          <h2>Features Section</h2>
          <p>Features content</p>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <Container className="py-8">
          <h2>CTA Section</h2>
          <p>Call to action</p>
        </Container>
      </section>
    </main>
  )
}

// ============================================================================
// 3. SIZE VARIANTS - Content Width Control
// ============================================================================

/**
 * Narrow Content - Focus & Readability
 * Perfect for: blog posts, articles, documentation
 */
export function NarrowContentExample() {
  return (
    <Container size="sm" className="py-12">
      <article>
        <h1>Blog Post Title</h1>
        <p>Optimal line length for reading (60-75 characters)</p>
      </article>
    </Container>
  )
}

/**
 * Wide Content - Dashboards & Data
 * Perfect for: admin panels, tables, data grids
 */
export function WideContentExample() {
  return (
    <Container size="xl" className="py-8">
      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-4 md:col-span-3">Main content area</div>
        <div className="col-span-4 md:col-span-1">Sidebar</div>
      </div>
    </Container>
  )
}

/**
 * Full Width - Edge-to-Edge Sections
 * Perfect for: hero backgrounds, image galleries, maps
 */
export function FullWidthExample() {
  return (
    <section className="relative">
      {/* Background wrapper */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />

      {/* Content with padding but no width constraint */}
      <Container size="full" className="relative py-20">
        <h1 className="text-5xl font-bold">Full Width Hero</h1>
        <p>Edge-to-edge background with contained content</p>
      </Container>
    </section>
  )
}

// ============================================================================
// 4. PADDING VARIANTS - Spacing Control
// ============================================================================

/**
 * Reduced Padding - Compact Layouts
 * Perfect for: cards, compact components, dense information
 */
export function ReducedPaddingExample() {
  return (
    <Container padding="sm" className="py-6">
      <div className="bg-card p-4 rounded-lg border">
        <h3>Compact Card</h3>
        <p>Less horizontal padding for compact layouts</p>
      </div>
    </Container>
  )
}

/**
 * No Padding - Custom Layouts
 * Perfect for: nested containers, custom grid layouts
 */
export function NoPaddingExample() {
  return (
    <Container padding="none" className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* You control padding inside */}
        <div className="px-4 bg-card rounded-lg">
          <h3>Custom Column 1</h3>
        </div>
        <div className="px-4 bg-card rounded-lg">
          <h3>Custom Column 2</h3>
        </div>
      </div>
    </Container>
  )
}

// ============================================================================
// 5. REAL-WORLD PAGE EXAMPLES
// ============================================================================

/**
 * E-commerce Product Page
 * Demonstrates complex layout with multiple Container sizes
 */
export function ProductPageExample() {
  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <Container className="py-4">
        <nav className="text-sm text-muted-foreground">
          Home → Products → Category → Product
        </nav>
      </Container>

      {/* Product Section - Default width */}
      <Container className="py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>Product Images</div>
          <div>Product Details</div>
        </div>
      </Container>

      {/* Product Description - Narrower for readability */}
      <Container size="md" className="py-8 border-t">
        <h2>Description</h2>
        <p>Long-form content with optimal line length</p>
      </Container>

      {/* Related Products - Full width for grid */}
      <Container className="py-12 border-t">
        <h2>Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-card p-4 rounded-lg border">
              Product {i + 1}
            </div>
          ))}
        </div>
      </Container>
    </main>
  )
}

/**
 * Blog/Article Page
 * Optimized for reading experience
 */
export function BlogPageExample() {
  return (
    <main className="min-h-screen bg-background">
      {/* Article Header - Centered, narrow */}
      <Container size="sm" className="py-12 text-center">
        <p className="text-sm text-primary font-semibold">Category</p>
        <h1 className="text-4xl font-bold mt-4">Article Title</h1>
        <p className="text-muted-foreground mt-4">By Author • Date</p>
      </Container>

      {/* Article Content - Narrow for optimal reading */}
      <Container size="sm" className="pb-12">
        <article className="prose prose-lg">
          <p>Article content with optimal line length (60-75 characters).</p>
          <p>This ensures the best reading experience on all devices.</p>
        </article>
      </Container>

      {/* Author Section - Default width */}
      <Container className="py-8 border-t border-b">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-full" />
          <div>
            <p className="font-semibold">Author Name</p>
            <p className="text-sm text-muted-foreground">Bio text</p>
          </div>
        </div>
      </Container>

      {/* Related Articles - Default width */}
      <Container className="py-12">
        <h2>Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {[...Array(3)].map((_, i) => (
            <article key={i} className="bg-card p-6 rounded-lg border">
              <h3 className="font-semibold">Article {i + 1}</h3>
              <p className="text-sm text-muted-foreground mt-2">Excerpt</p>
            </article>
          ))}
        </div>
      </Container>
    </main>
  )
}

/**
 * Landing Page
 * Multiple sections with different layouts
 */
export function LandingPageExample() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero - Full width background */}
      <section className="relative py-20 bg-gradient-to-b from-primary/10 to-background">
        <Container className="py-12 text-center">
          <h1 className="text-5xl font-bold">Hero Title</h1>
          <p className="text-xl text-muted-foreground mt-6">Hero subtitle</p>
          <div className="mt-8 flex gap-4 justify-center">
            <button>CTA 1</button>
            <button>CTA 2</button>
          </div>
        </Container>
      </section>

      {/* Features - Default width */}
      <Container className="py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Features</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-lg mx-auto mb-4" />
              <h3 className="font-semibold">Feature {i + 1}</h3>
              <p className="text-sm text-muted-foreground mt-2">Description</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Pricing - Medium width */}
      <Container size="md" className="py-20 bg-secondary/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Pricing</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-card p-6 rounded-lg border">
              <h3 className="font-semibold">Plan {i + 1}</h3>
              <p className="text-3xl font-bold mt-4">${(i + 1) * 10}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* CTA - Default width */}
      <Container className="py-20 text-center">
        <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
        <button className="mt-6">Get Started</button>
      </Container>
    </main>
  )
}

// ============================================================================
// 6. INTEGRATION WITH EXISTING PAGES
// ============================================================================

/**
 * How to refactor existing pages to use Container
 */
export function RefactorExample() {
  return (
    <main className="min-h-screen bg-background">
      {/* ❌ BEFORE - Inconsistent spacing */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1>Title</h1>
      </div> */}

      {/* ✅ AFTER - Consistent, maintainable */}
      <Container className="py-8">
        <h1>Title</h1>
      </Container>

      {/* ❌ BEFORE - Different padding across pages */}
      {/* <div className="container mx-auto px-2 sm:px-4">...</div>
          <div className="container mx-auto px-4 sm:px-6">...</div>
          <div className="max-w-6xl mx-auto px-4">...</div> */}

      {/* ✅ AFTER - Consistent everywhere */}
      <Container>...</Container>
      <Container>...</Container>
      <Container size="sm">...</Container>
    </main>
  )
}

// ============================================================================
// 7. BEST PRACTICES CHECKLIST
// ============================================================================

/**
 * ✅ DO:
 * - Use Container at page level for consistent outer margins
 * - Add vertical spacing via className (py-*, mt-*, mb-*)
 * - Use size variants to create visual hierarchy
 * - Keep padding consistent across similar content types
 * - Use semantic HTML (main, section, article) with Container
 * - Combine with other layout utilities (flex, grid)
 *
 * ❌ DON'T:
 * - Don't add horizontal padding to child elements (Container handles it)
 * - Don't use inconsistent max-w-* values directly
 * - Don't nest Containers deeply (1-2 levels max)
 * - Don't override horizontal padding unless absolutely necessary
 * - Don't use different padding for similar page types
 *
 * 📱 RESPONSIVE BEHAVIOR:
 * - Mobile (< 640px): px-2 (8px) - Minimal padding
 * - Tablet (≥ 640px): px-4 (16px) - Comfortable padding
 * - Laptop (≥ 768px): px-6 (24px) - Standard padding
 * - Desktop (≥ 1024px): px-8 (32px) - Generous padding
 *
 * 🎯 SIZE USAGE GUIDE:
 * - size="sm" (default): Blog posts, articles, docs
 * - size="md": Forms, focused content
 * - size="lg" (default): Most pages, features, pricing
 * - size="xl": Dashboards, data tables, wide layouts
 * - size="full": Hero backgrounds, image galleries
 * - size="none": Custom layouts, edge-to-edge content
 */
