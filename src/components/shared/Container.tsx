import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Container Component
 *
 * Industry-standard approach for consistent layout spacing across your Next.js application.
 * This component ensures uniform padding and max-width constraints at every breakpoint.
 *
 * Usage:
 * - Use at the start of every page, section, or component that needs consistent spacing
 * - Automatically handles responsive padding: px-2 on mobile, scaling up on larger screens
 * - Provides centered, constrained content width for optimal readability
 *
 * @example
 * ```tsx
 * <Container>
 *   <h1>My Page Content</h1>
 * </Container>
 *
 * <Container size="sm">
 *   <p>Narrower content</p>
 * </Container>
 *
 * <Container size="lg" className="py-8">
 *   <section>Wider section with vertical padding</section>
 * </Container>
 * ```
 */

const containerVariants = cva(
  "w-full mx-auto px-2 sm:px-4 md:px-6 lg:px-10 xl:px-12",
  {
    variants: {
      size: {
        default: "max-w-7xl",
        sm: "max-w-4xl",
        md: "max-w-5xl",
        lg: "max-w-7xl",
        xl: "max-w-8xl",
        full: "max-w-full",
        none: "max-w-none",
      },
      padding: {
        default: "px-2 sm:px-4 md:px-6 lg:px-10 xl:px-12",
        none: "px-0",
        sm: "px-2 sm:px-3 md:px-4 lg:px-8",
        md: "px-3 sm:px-4 md:px-6 lg:px-10 xl:px-12",
        lg: "px-4 sm:px-6 md:px-8 lg:px-14",
      },
    },
    defaultVariants: {
      size: "default",
      padding: "default",
    },
  }
)

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  asChild?: boolean
}

/**
 * Container Component
 *
 * Provides consistent horizontal padding and max-width constraints across your application.
 * Use this at the root of every page, section, or component that needs layout consistency.
 */
export function Container({
  className,
  size = "default",
  padding = "default",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(containerVariants({ size, padding }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Container Component - Industry Standard Implementation
 *
 * BREAKDOWN OF RESPONSIVE PADDING:
 * - Mobile (< 640px): px-2 (8px) - Minimal padding for small screens
 * - Small (≥ 640px): px-4 (16px) - Comfortable padding for tablets
 * - Medium (≥ 768px): px-6 (24px) - Standard padding for laptops
 * - Large (≥ 1024px): px-8 (32px) - Generous padding for desktops
 *
 * SIZE VARIANTS:
 * - default: max-w-7xl (1280px) - Standard content width
 * - sm: max-w-4xl (896px) - Narrower, focused content
 * - md: max-w-5xl (1024px) - Medium width content
 * - lg: max-w-7xl (1280px) - Wide content areas
 * - xl: max-w-8xl (1536px) - Extra wide sections
 * - full: max-w-full - Full viewport width
 * - none: max-w-none - No width constraint
 *
 * PADDING VARIANTS:
 * - default: Standard responsive padding (px-2 → px-8)
 * - none: No horizontal padding
 * - sm: Reduced padding (px-2 → px-6)
 * - md: Medium padding (px-3 → px-8)
 * - lg: Increased padding (px-4 → px-12)
 *
 * INDUSTRY BEST PRACTICES:
 * 1. Always use Container at page level for consistent outer margins
 * 2. Nest Containers for section-level spacing when needed
 * 3. Use size variants to control content width hierarchy
 * 4. Extend with className for vertical spacing (py-*, mt-*, mb-*)
 * 5. Keep padding consistent - only adjust when design requires it
 *
 * PERFORMANCE CONSIDERATIONS:
 * - Uses Tailwind's responsive prefixes for optimal CSS generation
 * - Variants prevent invalid prop combinations
 * - Extensible via className without breaking consistency
 */
