'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ChevronDown, Menu as MenuIcon, Heart, ShoppingCart, User, Truck, Home, Grid3X3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { LogoutButton } from './logout-button';
import { CartNavbarTrigger } from '@/components/cart';
import { useWishlist } from '@/contexts/WishlistContext';
import { WishlistNavbarTrigger } from '@/components/wishlist';
import type { Category } from '@/types/api/category.types';
import { cn } from '@/lib/utils';
import { getCategoryUrl } from '@/lib/urls';
import { getFeaturedCategories } from '@/actions/categories/get-featured-categories';
import { searchProducts, type SearchProductResultItem } from '@/actions/products/search-products';
import * as pixel from '@/lib/meta-pixel';

interface NavbarClientProps {
  customer?: {
    name?: string;
    email?: string;
    profile_picture?: string;
  } | null;
}

type NavbarCustomer = NavbarClientProps['customer'];

function Logo({ size = 'default' }: { size?: 'default' | 'small' }) {
  const logoSize = size === 'default' ? "h-14 w-14" : "h-11 w-11";
  const logoImageSize = size === 'default' ? "56px" : "44px";

  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-3 transition-opacity duration-200 hover:opacity-85 focus-visible:ring-2 focus-visible:ring-primary group"
      aria-label="Zinnia home"
    >
      <div className={cn(
        "relative shrink-0 transition-transform duration-500 ease-out group-hover:scale-105",
        logoSize
      )}>
        <Image
          src="/images/zinnia-logo.png"
          alt="Zinnia"
          fill
          priority
          sizes={logoImageSize}
          className="scale-[1.28] object-contain"
        />
      </div>

      <div className="flex flex-col items-start -space-y-0.5">
        <span className={cn(
          "font-extrabold tracking-[0.22em] text-foreground uppercase leading-none font-sans transition-colors duration-300 group-hover:text-primary",
          size === 'default' ? "text-xl lg:text-2xl" : "text-lg"
        )}>
          Zinnia
        </span>
        <span className={cn(
          "font-bold tracking-[0.38em] text-muted-foreground uppercase leading-none pl-0.5 transition-colors duration-300 group-hover:text-accent",
          size === 'default' ? "text-[9px]" : "text-[8px]"
        )}>
          Bangladesh
        </span>
      </div>
    </Link>
  );
}

const NAVBAR_CONTAINER_CLASS = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12";

function SearchBar({
  isMobile = false,
  searchQuery,
  searchResults,
  isSearching,
  isOpen,
  onSearchChange,
  onFocus,
  onClose,
  inputId,
}: {
  isMobile?: boolean;
  searchQuery: string;
  searchResults: SearchProductResultItem[];
  isSearching: boolean;
  isOpen: boolean;
  onSearchChange: (query: string) => void;
  onFocus: () => void;
  onClose: () => void;
  inputId?: string;
}) {
  const hasQuery = searchQuery.trim().length > 0;
  const showResults = isOpen && hasQuery;

  return (
    <div className={cn(
      "relative flex w-full items-center rounded-full border border-primary/25 bg-white shadow-sm transition-all duration-200 focus-within:border-primary focus-within:shadow-md",
      isMobile ? "h-10" : "h-12 flex-1 max-w-xl"
    )}>
      <Input
        id={inputId}
        placeholder={isMobile ? "Search products" : "Search products..."}
        value={searchQuery}
        onFocus={onFocus}
        onChange={(e) => onSearchChange(e.target.value)}
        className={cn(
          "h-full flex-1 rounded-full border-0 bg-transparent pl-4 pr-16 text-sm font-medium text-foreground placeholder:text-muted-foreground focus-visible:bg-transparent focus-visible:ring-0",
          isMobile && "pl-3.5 pr-12 text-[13px]"
        )}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
          }
        }}
      />
      <Button
        type="button"
        aria-label="Focus search input"
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => e.currentTarget.parentElement?.querySelector('input')?.focus()}
        className={cn(
          "absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full px-0 shadow-sm",
          isMobile ? "h-8 w-9" : "h-9 w-12"
        )}
      >
        <Search className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
      </Button>
      {showResults && (
        <div className={cn(
          "absolute left-0 right-0 z-50 overflow-hidden rounded-lg border border-border bg-white shadow-xl",
          isMobile ? "top-[calc(100%+0.375rem)]" : "top-[calc(100%+0.5rem)]"
        )}>
          {isSearching ? (
            <div className="px-4 py-3 text-sm text-muted-foreground">Searching...</div>
          ) : searchResults.length > 0 ? (
            <div className="max-h-72 overflow-y-auto py-1">
              {searchResults.map((product) => (
                <Link
                  key={product.slug}
                  href={`/shop/${product.slug}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onClose}
                  className="block px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {product.name}
                </Link>
              ))}
            </div>
          ) : (
            <div className="px-4 py-3 text-sm text-muted-foreground">No products found</div>
          )}
        </div>
      )}
    </div>
  );
}

function UserAccount({
  customer,
  onOpenWishlist,
}: {
  customer: NavbarCustomer;
  onOpenWishlist: () => void;
}) {
  return (
    <>
      {customer ? (
        <DropdownMenu>
          <DropdownMenuTrigger className="flex flex-col md:flex-row items-center justify-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors outline-none select-none min-w-fit data-[state=open]:bg-gray-100 focus-visible:ring-2 focus-visible:ring-primary">
            <div className="flex items-center justify-center">
              {customer.profile_picture ? (
                <img
                  src={customer.profile_picture}
                  alt="Profile"
                  loading="lazy"
                  className="h-8 w-8 rounded-full object-cover border-2 border-primary/20 hover:border-primary/50 transition-colors"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border-2 border-primary/30">
                  <span className="text-sm font-bold text-primary">
                    {(customer.name || customer.email)?.[0].toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <div className="hidden md:flex flex-col items-start -space-y-1">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Account</span>
              <span className="text-sm font-semibold truncate max-w-[120px]">{customer.name?.split(' ')[0] || 'User'}</span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 mt-2 rounded-xl shadow-xl border border-border/50">
            <div className="px-3 py-3 bg-gradient-to-r from-primary/5 to-transparent rounded-t-lg mb-1">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Account</p>
              <p className="text-sm font-semibold truncate text-foreground">{customer.name || customer.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => { window.location.href = '/profile'; }}
              className="cursor-pointer py-2.5 font-medium hover:bg-primary/10 transition-colors focus-visible:bg-primary/10 rounded-md mx-1"
            >
              <User className="h-4 w-4 mr-2" />
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => { window.location.href = '/profile/orders'; }}
              className="cursor-pointer py-2.5 font-medium hover:bg-primary/10 transition-colors focus-visible:bg-primary/10 rounded-md mx-1"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Order History
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={onOpenWishlist}
              className="cursor-pointer py-2.5 font-medium hover:bg-primary/10 transition-colors focus-visible:bg-primary/10 rounded-md mx-1"
            >
              <Heart className="h-4 w-4 mr-2" />
              Saved Items
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuItem className="p-0 m-0 focus-visible:bg-transparent">
              <LogoutButton className="w-full rounded-md px-3 py-2.5 text-left cursor-pointer hover:bg-destructive/10 text-destructive hover:text-destructive transition-colors font-medium flex items-center" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link
          href="/auth/sign-in"
          className="flex flex-col md:flex-row items-center justify-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <User className="h-5 w-5 text-muted-foreground" />
          <div className="hidden md:flex flex-col items-start -space-y-1">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Sign In</span>
            <span className="text-sm font-semibold">Account</span>
          </div>
        </Link>
      )}
    </>
  );
}

export function NavbarClient({ customer }: NavbarClientProps) {
  const { setIsOpen: setWishlistOpen } = useWishlist();
  const pathname = usePathname();
  const [featuredCategories, setFeaturedCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchProductResultItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredFeaturedCategory, setHoveredFeaturedCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileCategories, setExpandedMobileCategories] = useState<Set<string>>(new Set());
  const [isTopNavHidden, setIsTopNavHidden] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollYRef = useRef(0);

  const isHomePage = pathname === '/';
  const showCategoryNav = isHomePage;
  const showProductSearch = isHomePage;
  const isAuthPage = pathname.startsWith('/auth');
  const shouldHideTopNav = isHomePage && isTopNavHidden;

  // Hide top navbar only on the home page when scrolled past 80px; keep it visible elsewhere.
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (isHomePage) {
        if (currentScrollY > 80) {
          setIsTopNavHidden(true);
        } else if (currentScrollY === 0) {
          setIsTopNavHidden(false);
        }
      } else {
        setIsTopNavHidden(false);
      }

      setIsScrolled(currentScrollY > 10);
      lastScrollYRef.current = currentScrollY;
    };
    const frame = window.requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHomePage]);

  useEffect(() => {
    const fetchFeaturedCategories = async () => {
      const result = await getFeaturedCategories(true);
      if (result.success) {
        const activeFeaturedCategories = result.data
          .filter((cat: Category) => cat.is_active)
          .map((cat: Category) => ({
            ...cat,
            children: cat.children?.filter((child: Category) => child.is_active) || []
          }));
        setFeaturedCategories(activeFeaturedCategories);
      }
    };
    fetchFeaturedCategories();
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setIsSearchOpen(true);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    searchTimeoutRef.current = setTimeout(async () => {
      const result = await searchProducts(query, 8);
      setSearchResults(result.success ? result.data : []);
      setIsSearching(false);
      pixel.search({ search_string: query });
    }, 250);
  }, []);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  }, []);

  const toggleMobileCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedMobileCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedMobileCategories(newExpanded);
  };

  return (
    <>
    {/* DESKTOP TOP NAVBAR */}
    <div className={cn(
      "hidden md:block sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl transition-transform duration-300 ease-in-out supports-[backdrop-filter]:bg-white/80",
      shouldHideTopNav && "-translate-y-full"
    )}>
      <div className={NAVBAR_CONTAINER_CLASS}>
        <div className="flex h-20 items-center justify-between gap-4 lg:gap-6">
          <Logo />

          {showProductSearch ? (
            <div className="flex min-w-0 flex-1 justify-center">
              <div className="w-full max-w-2xl">
                <SearchBar
                  searchQuery={searchQuery}
                  searchResults={searchResults}
                  isSearching={isSearching}
                  isOpen={isSearchOpen}
                  onSearchChange={handleSearchChange}
                  onFocus={() => setIsSearchOpen(true)}
                  onClose={closeSearch}
                />
              </div>
            </div>
          ) : (
            <div className="min-w-0 flex-1" />
          )}

          <div className="flex shrink-0 items-center gap-1 lg:gap-2">
            <UserAccount customer={customer} onOpenWishlist={() => setWishlistOpen(true)} />
            <Separator orientation="vertical" className="mx-1 h-6 lg:mx-2" />
            <WishlistNavbarTrigger />
            <CartNavbarTrigger />
          </div>
        </div>
      </div>
    </div>

    {/* DESKTOP CATEGORY NAVIGATION */}
    {showCategoryNav && (
      <div className={cn(
        "hidden md:block sticky top-0 z-40 w-full border-b border-border/60 bg-white/95 backdrop-blur-xl transition-all duration-300 supports-[backdrop-filter]:bg-white/80",
        isScrolled ? "shadow-md" : "shadow-sm"
      )}>
        <div className={NAVBAR_CONTAINER_CLASS}>
          <div className="flex items-center gap-4 py-0">
            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto no-scrollbar">
              <Link
                href="/shop"
                className="flex h-14 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-4 text-sm font-semibold text-foreground transition-all duration-200 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <MenuIcon className="h-4 w-4" />
                All Categories
              </Link>

              <Separator orientation="vertical" className="mx-1 h-6 shrink-0" />

              {featuredCategories.map((category) => (
                <div key={category._id} className="relative flex h-14 items-center group">
                  {category.children && category.children.length > 0 ? (
                    <HoverCard
                      open={hoveredFeaturedCategory === category._id}
                      onOpenChange={(open) => {
                        setHoveredFeaturedCategory(open ? category._id : null);
                      }}
                    >
                      <HoverCardTrigger>
                        <Link
                          href={getCategoryUrl([category.slug])}
                          className="flex h-14 cursor-pointer items-center gap-1 rounded-md bg-transparent px-3 text-sm font-semibold text-foreground transition-all hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          {category.name}
                          <ChevronDown className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200 opacity-60 group-hover:opacity-100",
                            hoveredFeaturedCategory === category._id && "rotate-180"
                          )} />
                        </Link>
                      </HoverCardTrigger>
                      <HoverCardContent
                        align="start"
                        sideOffset={-4}
                        className="mt-0 w-max max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border/50 bg-white p-0 shadow-xl animate-in fade-in-0 zoom-in-95"
                      >
                        <div
                          className="grid max-h-[70vh] overflow-y-auto"
                          style={{
                            gridTemplateColumns: `repeat(${Math.min(category.children.length, 5)}, minmax(14rem, 17rem))`,
                          }}
                        >
                          {category.children.map((group, index) => (
                            <MegaMenuColumn
                              key={group._id}
                              root={category}
                              group={group}
                              shaded={index % 2 === 1}
                            />
                          ))}
                        </div>
                      </HoverCardContent>
                    </HoverCard>
                  ) : (
                    <Link
                      href={getCategoryUrl([category.slug])}
                      className="flex h-14 items-center whitespace-nowrap rounded-md px-3 text-sm font-semibold text-foreground transition-all duration-200 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {category.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <Link
              href="/track-order"
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-primary/20 bg-primary/5 px-4 text-sm font-semibold text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Truck className="h-4 w-4" />
              Track your order
            </Link>
          </div>
        </div>
      </div>
    )}

    {/* MOBILE HEADER */}
    <header className={cn(
      "md:hidden sticky top-0 z-50 w-full max-w-full overflow-x-clip border-b border-border/60 bg-white/95 backdrop-blur-xl transition-all duration-300 supports-[backdrop-filter]:bg-white/80",
      isScrolled ? "shadow-md border-border" : "shadow-sm"
    )}>
      <div className="flex w-full flex-col">
        {/* Main Mobile Bar */}
        <div className="flex h-16 items-center justify-between gap-3 bg-white px-4">
          <Logo size="small" />

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-foreground transition-all hover:bg-gray-100 active:scale-95 focus-visible:ring-2 focus-visible:ring-primary">
              <MenuIcon className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[min(88vw,24rem)] flex-col gap-0 overflow-hidden bg-white p-0">
              {/* Mobile Menu Header */}
              <SheetHeader className="p-4 border-b bg-gradient-to-r from-primary/5 to-transparent text-left">
                {customer ? (
                  <div className="flex items-center gap-3 h-16 mt-2">
                    {customer.profile_picture ? (
                      <img
                        src={customer.profile_picture}
                        alt="Profile"
                        loading="lazy"
                        className="h-12 w-12 rounded-full border-2 border-primary/20 object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border-2 border-primary/30 flex-shrink-0">
                        <span className="text-lg font-bold text-primary">{(customer.name || customer.email)?.[0].toUpperCase()}</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <SheetTitle className="text-base font-bold">Hi, {customer.name?.split(' ')[0] || 'User'}</SheetTitle>
                      <p className="text-xs text-muted-foreground truncate font-medium">{customer.email}</p>
                    </div>
                  </div>
                ) : (
                  <SheetTitle className="text-left font-bold text-lg flex items-center gap-2 h-14">
                    Welcome to Zinnia.
                  </SheetTitle>
                )}
              </SheetHeader>

              {/* Mobile Menu Content */}
              <div className="no-scrollbar flex-1 overflow-y-auto">
                {!customer && (
                  <div className="p-4 bg-primary/5 border-b">
                    <Link href="/auth/sign-in" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button className="w-full font-bold h-11 text-base shadow-sm rounded-lg">
                        Sign In / Register
                      </Button>
                    </Link>
                  </div>
                )}

                {/* Categories Section */}
                <div className="p-4">
                  <p className="px-2 pb-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Shop Categories</p>
                  <div className="space-y-1">
                    {featuredCategories.map((cat) => (
                      <div key={cat._id}>
                        <button
                          onClick={() => toggleMobileCategory(cat._id)}
                          className="w-full flex items-center justify-between px-3 py-3.5 text-sm font-semibold hover:bg-primary/10 rounded-lg transition-all duration-200 group"
                        >
                          {cat.name}
                          <ChevronDown className={cn(
                            "h-4 w-4 transition-transform duration-200 opacity-60 group-hover:opacity-100",
                            expandedMobileCategories.has(cat._id) && "rotate-180"
                          )} />
                        </button>

                        {/* Subcategories */}
                        {expandedMobileCategories.has(cat._id) && cat.children && cat.children.length > 0 && (
                          <div className="space-y-1 pl-2 mt-1">
                            {cat.children.map((child) => (
                              <Link
                                key={child._id}
                                href={getCategoryUrl([cat.slug, child.slug])}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-2" />

                {/* User Menu Items */}
                <div className="p-4 space-y-2">
                  <p className="px-2 pb-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">Account</p>
                  {customer && (
                    <>
                      <Link
                        href="/profile"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 text-sm font-medium hover:bg-primary/10 rounded-lg transition-all duration-200"
                      >
                        <User className="h-4 w-4 text-muted-foreground" />
                        My Profile
                      </Link>
                      <Link
                        href="/profile/orders"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 text-sm font-medium hover:bg-primary/10 rounded-lg transition-all duration-200"
                      >
                        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                        Order History
                      </Link>
                      <button
                        onClick={() => {
                          setWishlistOpen(true);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 text-sm font-medium hover:bg-primary/10 rounded-lg transition-all duration-200 text-left"
                      >
                        <Heart className="h-4 w-4 text-muted-foreground" />
                        Saved Items
                      </button>
                    </>
                  )}

                  <Link href="/track-order" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-foreground">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    Track Order
                  </Link>

                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-foreground">
                    Contact
                  </Link>
                </div>
              </div>

              {/* Mobile Menu Footer */}
              {customer && (
                <div className="p-4 border-t bg-gray-50">
                  <LogoutButton className="h-11 w-full rounded-lg bg-accent px-4 text-base font-bold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 hover:text-accent-foreground disabled:opacity-60" />
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {/* Mobile Search Bar */}
        {showProductSearch && (
          <div className="border-t bg-gray-50/70 px-3 py-2">
            <SearchBar
              isMobile={true}
              inputId="zinnia-mobile-search"
              searchQuery={searchQuery}
              searchResults={searchResults}
              isSearching={isSearching}
              isOpen={isSearchOpen}
              onSearchChange={handleSearchChange}
              onFocus={() => setIsSearchOpen(true)}
              onClose={closeSearch}
            />
          </div>
        )}
      </div>
    </header>

    {!isAuthPage && (
      <nav
        aria-label="Mobile storefront navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/60 bg-white/80 px-2 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] pt-1.5 text-foreground shadow-[0_-10px_30px_rgba(15,23,42,0.16)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/65 md:hidden"
      >
      <div className="grid h-14 grid-cols-5 items-center">
        <Link
          href="/"
          className={cn(
            "flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium text-muted-foreground transition-colors active:scale-95",
            pathname === "/" && "bg-primary/10 text-primary"
          )}
        >
          <Home className="size-5" />
          <span>Home</span>
        </Link>
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium text-muted-foreground transition-colors active:scale-95"
        >
          <Grid3X3 className="size-5" />
          <span>Categories</span>
        </button>
        <WishlistNavbarTrigger className="h-full min-w-0 rounded-xl px-1 py-0 text-[10px] text-muted-foreground hover:bg-primary/10 focus-visible:ring-primary/30" />
        <CartNavbarTrigger className="h-full min-w-0 rounded-xl px-1 py-0 text-[10px] text-muted-foreground hover:bg-primary/10 focus-visible:ring-primary/30" />
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              "flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium text-muted-foreground transition-colors outline-none active:scale-95 data-[state=open]:bg-primary/10 data-[state=open]:text-primary focus-visible:ring-2 focus-visible:ring-primary/40",
              pathname.startsWith("/profile") && "bg-primary/10 text-primary"
            )}
            aria-label={customer ? "Choose account page" : "Sign in"}
          >
            {customer?.profile_picture ? (
              <img
                src={customer.profile_picture}
                alt={customer.name || "Profile"}
                loading="lazy"
                className="size-6 rounded-full border border-primary/25 object-cover shadow-sm"
              />
            ) : (
              <User className="size-5" />
            )}
            <span className="max-w-full truncate">
              {customer ? customer.name?.split(" ")[0] || "Profile" : "Profile"}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            side="top"
            sideOffset={10}
            className="mb-1 w-48 rounded-xl border border-black/10 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.2)]"
          >
            {customer ? (
              <>
                <DropdownMenuItem
                  onClick={() => { window.location.href = '/profile/orders'; }}
                  className="cursor-pointer gap-3 rounded-lg px-3 py-3 text-sm font-semibold"
                >
                  <ShoppingCart className="size-4 text-primary" />
                  Orders
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => { window.location.href = '/profile'; }}
                  className="cursor-pointer gap-3 rounded-lg px-3 py-3 text-sm font-semibold"
                >
                  <User className="size-4 text-primary" />
                  Profile
                </DropdownMenuItem>
              </>
            ) : (
              <DropdownMenuItem
                onClick={() => { window.location.href = '/auth/sign-in'; }}
                className="cursor-pointer gap-3 rounded-lg px-3 py-3 text-sm font-semibold"
              >
                <User className="size-4 text-primary" />
                Sign In
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      </nav>
    )}
    </>
  );
}

function MegaMenuColumn({
  root,
  group,
  shaded,
}: {
  root: Category;
  group: Category;
  shaded?: boolean;
}) {
  return (
    <div className={cn('min-h-[320px] px-8 py-8 transition-colors', shaded ? 'bg-zinc-50' : 'bg-white')}>
      <MegaMenuGroup root={root} group={group} />
    </div>
  );
}

function MegaMenuGroup({ root, group }: { root: Category; group: Category }) {
  const groupPath = [root.slug, group.slug];

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={getCategoryUrl(groupPath)}
          className="text-base font-bold leading-6 text-foreground transition-colors hover:text-primary flex items-center gap-1.5 w-fit group"
        >
          {group.name}
          <span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-primary">→</span>
        </Link>

        {group.children && group.children.length > 0 && (
          <div className="mt-4 flex flex-col gap-3">
            {group.children.map((child) => (
              <Link
                key={child._id}
                href={getCategoryUrl([...groupPath, child.slug])}
                className="block text-[14px] font-medium leading-5 text-muted-foreground transition-all hover:text-primary hover:translate-x-1 duration-200 w-fit"
              >
                {child.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {group.children?.some((child) => child.children && child.children.length > 0) && (
        <div className="space-y-6 border-t border-border/60 pt-6">
          {group.children
            .filter((child) => child.children && child.children.length > 0)
            .map((nestedGroup) => (
              <div key={nestedGroup._id}>
                <Link
                  href={getCategoryUrl([...groupPath, nestedGroup.slug])}
                  className="text-base font-bold leading-6 text-foreground transition-colors hover:text-primary flex items-center gap-1.5 w-fit group"
                >
                  {nestedGroup.name}
                  <span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-primary">→</span>
                </Link>
                <div className="mt-4 flex flex-col gap-3">
                  {nestedGroup.children?.map((child) => (
                    <Link
                      key={child._id}
                      href={getCategoryUrl([...groupPath, nestedGroup.slug, child.slug])}
                      className="block text-[14px] font-medium leading-5 text-muted-foreground transition-all hover:text-primary hover:translate-x-1 duration-200 w-fit"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
