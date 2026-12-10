"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Banknote,
  ChevronRight,
  Gift,
  Home,
  Loader2,
  Mail,
  MapPin,
  Minus,
  PackageCheck,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  User,
  WalletCards,
} from "lucide-react";
import { toast } from "sonner";

import { getAddressesAction } from "@/actions/address";
import { placeOrderAction, previewOrderAction } from "@/actions/order";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/contexts/CartContext";
import { getCheckoutUrlForInput, parseCheckoutSearchParams } from "@/lib/checkout";
import { cn, formatCurrency, getImageUrl } from "@/lib/utils";
import { getProductUrl } from "@/lib/urls";
import type { Address } from "@/types/api/address.types";
import type { CartItem } from "@/types/api/cart.types";
import type { CheckoutPreview, CheckoutPreviewInput } from "@/types/api/order.types";
import * as pixel from "@/lib/meta-pixel";

const BANGLADESH_LOCATIONS = {
  districts: [
    "Barisal",
    "Chittagong",
    "Dhaka",
    "Khulna",
    "Mymensingh",
    "Rajshahi",
    "Rangpur",
    "Sylhet",
  ],
  areasByDistrict: {
    Barisal: ["Barguna", "Barisal", "Bhola", "Jhalokati", "Patuakhali", "Pirojpur"],
    Chittagong: [
      "Anwara",
      "Banshkhali",
      "Boalkhali",
      "Chandanaish",
      "Fatikchari",
      "Hathazari",
      "Lohagara",
      "Mirsarai",
      "Patiya",
      "Rangunia",
      "Raozan",
      "Sandwip (Guptachara)",
      "Satkania",
      "Sitakundu",
      "Bondor (Chittagong)",
      "Barahatia",
      "Karnaphuli",
      "Kotwali Chattogram",
      "Agrabad",
      "AK Khan",
      "Al-Amin Baria Madrasa",
      "Amin Jute Mills",
      "Anandabazar",
      "Boalkhali Charandwip",
      "Chandgaon",
      "Chattogram Airport",
      "Chattogram Bandar",
      "Chattogram Cantonment",
      "Colonel Hat",
      "Double Mooring",
      "DC Road",
      "Dewanhat",
      "Fatikchhari Narayanghat",
      "GEC",
      "Halishahar",
      "Chattogram University",
      "Jaldi Sadar",
      "Patiya Sadar",
      "Rampur",
      "Sitakunda Kumira",
      "South Halishahar",
      "Uttar Gachak",
      "Sandwip (Enam Nagar)",
      "Sandwip (Complex)",
      "Sandwip (Kalapani)",
      "Sandwip (Gasua)",
      "Bandarban",
      "Brahmanbaria",
      "Chandpur",
      "Chattogram",
      "Cox's Bazar",
      "Cumilla",
      "Feni",
      "Khagrachhari",
      "Lakshmipur",
      "Noakhali",
      "Rangamati",
    ],
    Dhaka: [
      "Bashundhara R/A",
      "Vatara",
      "Nadda",
      "Baridhara",
      "Baridhara DOHS",
      "Notun Bazar",
      "Shahjadpur",
      "Uttara",
      "Dhanmondi",
      "Gulshan",
      "Banani",
      "Mohakhali",
      "Mirpur DOHS",
      "Mohammadpur",
      "Elephant Road",
      "Farmgate",
      "Green Road",
      "Kawran Bazar",
      "New Market",
      "Paltan",
      "Panthapath",
      "Shantinagar",
      "Tejgaon",
      "Wari",
      "Badda",
      "Baily Road",
      "Banglamotor",
      "Bijoy Nagar",
      "Dhaka Cantonment",
      "Dhaka University",
      "Azimpur",
      "Gulistan",
      "Motijheel",
      "Shahbag",
      "Hatirjheel",
      "Moghbazar",
      "Mirpur",
      "Rampura",
      "Tongi Bazar (Dhaka)",
      "Gazipur",
      "Savar",
      "Narayanganj",
      "Manikganj",
      "Keranigonj",
      "Dhamrai",
      "Ashulia",
      "Baipail",
      "Amin Bazar",
    ],
    Khulna: [
      "Bagerhat",
      "Chuadanga",
      "Jessore",
      "Jhenaidah",
      "Khulna",
      "Kushtia",
      "Magura",
      "Meherpur",
      "Narail",
      "Satkhira",
    ],
    Mymensingh: ["Jamalpur", "Mymensingh", "Netrokona", "Sherpur"],
    Rajshahi: [
      "Bogra",
      "Chapainawabganj",
      "Joypurhat",
      "Naogaon",
      "Natore",
      "Pabna",
      "Rajshahi",
      "Sirajganj",
    ],
    Rangpur: [
      "Dinajpur",
      "Gaibandha",
      "Kurigram",
      "Lalmonirhat",
      "Nilphamari",
      "Panchagarh",
      "Rangpur",
      "Thakurgaon",
    ],
    Sylhet: ["Habiganj", "Moulvibazar", "Sunamganj", "Sylhet"],
  },
} as const;

type District = (typeof BANGLADESH_LOCATIONS.districts)[number];

type PaymentMethod = "cod";
type AddressTab = "saved" | "new";

interface CheckoutClientProps {
  isAuthenticated?: boolean;
}

export function CheckoutClient({ isAuthenticated = false }: CheckoutClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { fetchCart, removeFromCart, updateQuantity } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [isCartEditing, setIsCartEditing] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCouponCode, setAppliedCouponCode] = useState("");
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState<District | "">("");
  const [selectedArea, setSelectedArea] = useState("");
  const [pendingItemId, setPendingItemId] = useState<string | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [preview, setPreview] = useState<CheckoutPreview | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(true);
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [addressTab, setAddressTab] = useState<AddressTab>("new");
  const [isAddressLoading, setIsAddressLoading] = useState(true);

  const checkoutInput = useMemo<CheckoutPreviewInput>(
    () => parseCheckoutSearchParams(new URLSearchParams(searchParams.toString())),
    [searchParams]
  );
  const checkoutKey = useMemo(() => JSON.stringify(checkoutInput), [checkoutInput]);
  const isBuyNowCheckout = checkoutInput.source === "BUY_NOW";
  const checkoutItems = preview?.items || [];
  const checkoutTotalItems = preview?.total_items || 0;
  const checkoutTotalPrice = preview?.subtotal || 0;
  const discount = preview?.discount || 0;
  const grandTotal = preview?.total || 0;
  const couponDiscount = preview?.coupon_discount || preview?.coupon?.discount_applied || 0;
  const shippingDiscount = preview?.shipping_discount || preview?.coupon?.shipping_discount_applied || 0;
  const appliedCoupon = preview?.coupon || null;
  const deliveryCost = shippingDiscount > 0 ? preview?.base_shipping_cost || 0 : preview?.shipping_cost || 0;
  const availableAreas = selectedDistrict ? BANGLADESH_LOCATIONS.areasByDistrict[selectedDistrict] : [];
  const hasFiredCheckout = useRef(false);

  useEffect(() => {
    if (hasFiredCheckout.current) return;
    if (!preview) return;
    hasFiredCheckout.current = true;
    pixel.initiateCheckout({
      num_items: checkoutTotalItems,
      value: checkoutTotalPrice,
      currency: "BDT",
    });
  }, [preview, checkoutTotalItems, checkoutTotalPrice]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const getPreviewInputWithCoupon = useCallback(
    (couponCode = appliedCouponCode): CheckoutPreviewInput => ({
      ...checkoutInput,
      ...(couponCode.trim() ? { coupon_code: couponCode.trim().toUpperCase() } : {}),
    }),
    [appliedCouponCode, checkoutInput]
  );

  const loadPreview = useCallback(async () => {
    setIsPreviewLoading(true);
    setPreviewError(null);

    const result = await previewOrderAction(getPreviewInputWithCoupon());

    if (result.success) {
      setPreview(result.data);
    } else {
      setPreview(null);
      setPreviewError(result.error);
    }

    setIsPreviewLoading(false);
  }, [getPreviewInputWithCoupon]);

  useEffect(() => {
    let isActive = true;

    const loadActivePreview = async () => {
      setIsPreviewLoading(true);
      setPreviewError(null);

      const result = await previewOrderAction(getPreviewInputWithCoupon());
      if (!isActive) return;

      if (result.success) {
        setPreview(result.data);
      } else {
        setPreview(null);
        setPreviewError(result.error);
      }

      setIsPreviewLoading(false);
    };

    loadActivePreview();

    return () => {
      isActive = false;
    };
  }, [checkoutKey, getPreviewInputWithCoupon]);

  useEffect(() => {
    let isActive = true;

    const loadAddresses = async () => {
      setIsAddressLoading(true);
      const result = await getAddressesAction();
      if (!isActive) return;

      if (result.success && result.data.length > 0) {
        const addresses = result.data;
        const defaultAddress = addresses.find((address) => address.is_default) || addresses[0];
        setSavedAddresses(addresses);
        setSelectedAddressId(defaultAddress._id);
        setAddressTab("saved");
      } else {
        setSavedAddresses([]);
        setSelectedAddressId("");
        setAddressTab("new");
      }

      setIsAddressLoading(false);
    };

    loadAddresses();

    return () => {
      isActive = false;
    };
  }, []);

  const handleQuantityChange = async (item: CartItem, quantity: number) => {
    const availableQuantity = item.variant?.stock_quantity ?? item.product.stock_quantity ?? 0;

    if (quantity > availableQuantity) {
      toast.error(`Only ${availableQuantity} item(s) available`);
      return;
    }

    setPendingItemId(item._id);

    try {
      if (isBuyNowCheckout && checkoutInput.source === "BUY_NOW") {
        const nextInput: CheckoutPreviewInput = {
          source: "BUY_NOW",
          buy_now: {
            ...checkoutInput.buy_now,
            quantity: Math.max(1, quantity),
          },
        };

        router.replace(getCheckoutUrlForInput(nextInput), { scroll: false });
        return;
      }

      if (quantity < 1) {
        await removeFromCart({
          product: item.product._id,
          variant: item.variant?._id,
        });
      } else {
        await updateQuantity({
          product: item.product._id,
          quantity,
          variant: item.variant?._id,
        });
      }

      await loadPreview();
    } finally {
      setPendingItemId(null);
    }
  };

  const handleRemove = async (item: CartItem) => {
    setPendingItemId(item._id);

    if (isBuyNowCheckout) {
      router.push("/");
      return;
    }

    try {
      await removeFromCart({
        product: item.product._id,
        variant: item.variant?._id,
      });
      await loadPreview();
    } finally {
      setPendingItemId(null);
    }
  };

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();

    if (!code) {
      toast.error("Enter a coupon code");
      return;
    }

    if (!checkoutItems.length) {
      toast.error(isBuyNowCheckout ? "No item selected for checkout" : "Your cart is empty");
      return;
    }

    setIsApplyingCoupon(true);
    const result = await previewOrderAction(getPreviewInputWithCoupon(code));
    setIsApplyingCoupon(false);

    if (!result.success) {
      setAppliedCouponCode("");
      toast.error("Invalid coupon code");
      return;
    }

    setAppliedCouponCode(code);
    setCouponInput(code);
    setPreview(result.data);
    setPreviewError(null);
    toast.success(result.data.coupon?.coupon_code ? "Coupon applied" : "Coupon applied");
  };

  const handleRemoveCoupon = async () => {
    setAppliedCouponCode("");
    setCouponInput("");
    setIsApplyingCoupon(true);
    const result = await previewOrderAction(getPreviewInputWithCoupon(""));
    setIsApplyingCoupon(false);

    if (result.success) {
      setPreview(result.data);
      setPreviewError(null);
    }
  };

  const handlePlaceOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!checkoutItems.length) {
      toast.error(isBuyNowCheckout ? "No item selected for checkout" : "Your cart is empty");
      return;
    }

    if (!acceptedTerms) {
      toast.error("Please accept the terms before placing your order");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const selectedSavedAddress =
      addressTab === "saved"
        ? savedAddresses.find((address) => address._id === selectedAddressId) || null
        : null;
    const name = selectedSavedAddress?.full_name || String(formData.get("name") || "").trim();
    const phone = selectedSavedAddress?.phone || String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const addressLabel = selectedSavedAddress?.label || String(formData.get("label") || "").trim();
    const district = selectedSavedAddress?.district || String(formData.get("district") || "").trim();
    const city =
      selectedSavedAddress?.city ||
      selectedSavedAddress?.district ||
      String(formData.get("district") || "").trim();
    const area =
      selectedSavedAddress?.area ||
      selectedSavedAddress?.city ||
      selectedSavedAddress?.district ||
      String(formData.get("area") || "").trim();
    const address = selectedSavedAddress?.address_line || String(formData.get("address") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (addressTab === "saved" && !selectedSavedAddress) {
      toast.error("Please choose a saved address or add a new one");
      return;
    }

    if (!name || !phone || !district || !area || !address) {
      toast.error("Please complete the required delivery fields");
      return;
    }

    setIsPlacingOrder(true);
    const result = await placeOrderAction({
      ...(checkoutInput.source === "BUY_NOW"
        ? {
            source: "BUY_NOW" as const,
            buy_now: checkoutInput.buy_now,
          }
        : {
            source: "CART" as const,
          }),
      customer: {
        name,
        phone,
        ...(email ? { email } : {}),
      },
      shipping: {
        label: addressLabel,
        district,
        city,
        area,
        address_line: address,
        ...(notes ? { customer_notes: notes } : {}),
      },
      payment_method: "COD",
      ...(appliedCouponCode ? { coupon_code: appliedCouponCode } : {}),
    });
    setIsPlacingOrder(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    const contentIds = checkoutItems.map((item) => item.product._id);
    pixel.purchase({
      content_ids: contentIds,
      content_type: "product",
      value: grandTotal,
      currency: "BDT",
      num_items: checkoutTotalItems,
    });

    toast.success("Order placed successfully");
    await fetchCart();
    router.push(`/checkout/success?order=${encodeURIComponent(result.data.order_number)}`);
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-secondary/45 px-3 py-5 sm:px-6 sm:py-8 lg:px-10 xl:px-12 lg:py-10">
      <form onSubmit={handlePlaceOrder} className="mx-auto min-w-0 max-w-6xl">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <span>Cart</span>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">Checkout</span>
        </nav>

        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_390px] lg:gap-6">
          <div className="space-y-6">
            {!isAuthenticated && <LoginPrompt />}

            <Panel
              eyebrow="Where should we deliver?"
              icon={<MapPin className="size-4" />}
              title="Delivery Details"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-1 rounded-lg border border-border bg-secondary/40 p-1 min-[420px]:grid-cols-2">
                  <button
                    aria-pressed={addressTab === "saved"}
                    className={cn(
                      "h-10 rounded-md px-3 text-sm font-semibold transition-colors",
                      addressTab === "saved"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                      savedAddresses.length === 0 && "cursor-not-allowed opacity-60"
                    )}
                    disabled={savedAddresses.length === 0}
                    onClick={() => setAddressTab("saved")}
                    type="button"
                  >
                    Saved Address
                  </button>
                  <button
                    aria-pressed={addressTab === "new"}
                    className={cn(
                      "h-10 rounded-md px-3 text-sm font-semibold transition-colors",
                      addressTab === "new"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    onClick={() => setAddressTab("new")}
                    type="button"
                  >
                    Add New Address
                  </button>
                </div>

                {addressTab === "saved" ? (
                  <div className="space-y-4">
                    {isAddressLoading ? (
                      <div className="flex h-28 items-center justify-center rounded-lg border border-border bg-background">
                        <Loader2 className="size-6 animate-spin text-primary" />
                      </div>
                    ) : savedAddresses.length > 0 ? (
                      <RadioGroup
                        className="grid gap-3"
                        onValueChange={setSelectedAddressId}
                        value={selectedAddressId}
                      >
                        {savedAddresses.map((address) => (
                          <SavedAddressOption key={address._id} address={address} />
                        ))}
                      </RadioGroup>
                    ) : (
                      <div className="rounded-lg border border-dashed border-border bg-background p-5 text-sm text-muted-foreground">
                        No saved address found.
                      </div>
                    )}
                    <Textarea
                      name="notes"
                      className="min-h-24 resize-y bg-background"
                      placeholder="Delivery Note (Optional)"
                    />
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field icon={<User className="size-4" />} className="sm:col-span-1">
                      <Input required name="name" className="h-12 pl-10" placeholder="Your full name" />
                    </Field>
                    <Field icon={<Tag className="size-4" />}>
                      <Input required name="label" className="h-12 pl-10" placeholder="Label (Home, Office)" />
                    </Field>
                    <Field icon={<Phone className="size-4" />}>
                      <div className="flex h-12 overflow-hidden rounded-lg border border-input bg-background transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
                        <span className="flex items-center gap-2 border-r border-border px-3 text-sm font-semibold text-foreground">
                          <span
                            aria-label="Bangladesh"
                            className="relative h-3.5 w-5 overflow-hidden rounded-[2px] bg-[#006A4E] shadow-sm"
                            role="img"
                          >
                            <span className="absolute left-[42%] top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41]" />
                          </span>
                          +88
                        </span>
                        <Input
                          required
                          name="phone"
                          className="h-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-3 pl-3 focus-visible:border-transparent focus-visible:ring-0"
                          placeholder="017xxxxxxxx"
                          type="tel"
                        />
                      </div>
                    </Field>
                    <Field icon={<Mail className="size-4" />}>
                      <Input
                        name="email"
                        className="h-12 pl-10"
                        placeholder="Email address (optional)"
                        type="email"
                      />
                    </Field>
                    <Select
                      name="district"
                      onValueChange={(value) => {
                        if (!value) return;
                        setSelectedDistrict(value as District);
                        setSelectedArea("");
                      }}
                      required
                      value={selectedDistrict}
                    >
                      <SelectTrigger className="h-12 bg-background">
                        <SelectValue placeholder="Select district" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {[...BANGLADESH_LOCATIONS.districts]
                            .sort((a, b) => a.localeCompare(b))
                            .map((district) => (
                              <SelectItem key={district} value={district}>
                                {district}
                              </SelectItem>
                            ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <Select
                      disabled={!selectedDistrict}
                      name="area"
                      onValueChange={(value) => setSelectedArea(value || "")}
                      required
                      value={selectedArea}
                    >
                      <SelectTrigger className="h-12 bg-background">
                        <SelectValue placeholder={selectedDistrict ? "Select area" : "Select district first"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {[...availableAreas]
                            .sort((a, b) => a.localeCompare(b))
                            .map((area) => (
                              <SelectItem key={area} value={area}>
                                {area}
                              </SelectItem>
                            ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <Field icon={<Home className="size-4" />} className="sm:col-span-2">
                      <Input
                        required
                        name="address"
                        className="h-12 pl-10"
                        placeholder="House no. / building / street / area"
                      />
                    </Field>
                    <Textarea
                      name="notes"
                      className="min-h-24 resize-y bg-background sm:col-span-2"
                      placeholder="Delivery Note (Optional)"
                    />
                  </div>
                )}
              </div>
            </Panel>

            <Panel eyebrow="Choose what feels easiest" icon={<WalletCards className="size-4" />} title="Payment Method">
              <RadioGroup
                value={paymentMethod}
                onValueChange={(value) => value && setPaymentMethod(value as PaymentMethod)}
                className="grid gap-3"
              >
                <PaymentOption icon={<Banknote className="size-5" />} value="cod" />
              </RadioGroup>
            </Panel>

          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Panel
              action={
                checkoutItems.length ? (
                  <Button
                    aria-pressed={isCartEditing}
                    className="h-8 gap-1.5 px-2 text-xs"
                    onClick={() => setIsCartEditing((editing) => !editing)}
                    type="button"
                    variant="ghost"
                  >
                    <Pencil className="size-3.5" />
                    {isCartEditing ? "Done" : "Edit Cart"}
                  </Button>
                ) : null
              }
              eyebrow={`${checkoutTotalItems} item${checkoutTotalItems === 1 ? "" : "s"}`}
              icon={<PackageCheck className="size-4" />}
              title="Order Summary"
            >
              <div className="mb-5">
                {isPreviewLoading ? (
                  <LoadingCart compact />
                ) : previewError ? (
                  <CheckoutError message={previewError} />
                ) : checkoutItems.length === 0 ? (
                  <EmptyCart isBuyNowCheckout={isBuyNowCheckout} />
                ) : (
                  <div className="max-h-[360px] divide-y divide-border overflow-y-auto pr-1">
                    {checkoutItems.map((item) => (
                      <CheckoutItem
                        key={item._id}
                        canEdit={isCartEditing}
                        item={item}
                        isPending={pendingItemId === item._id}
                        onQuantityChange={handleQuantityChange}
                        onRemove={handleRemove}
                      />
                    ))}
                  </div>
                )}
              </div>

              <Collapsible
                className="mb-5 rounded-lg border border-border bg-secondary/30"
                onOpenChange={setIsCouponOpen}
                open={isCouponOpen}
              >
                <CollapsibleTrigger
                  className="flex w-full items-center justify-between gap-3 p-3 text-left text-sm font-semibold text-foreground transition-colors hover:text-primary"
                  type="button"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Gift className="size-4 shrink-0 text-primary" />
                    <span>Have any coupon or gift voucher?</span>
                  </span>
                  <ChevronRight
                    className={cn("size-4 shrink-0 text-muted-foreground transition-transform", isCouponOpen && "rotate-90")}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-3 pb-3">
                  <div className="space-y-3 border-t border-border pt-3">
                    <div className="grid gap-2 min-[420px]:grid-cols-[minmax(0,1fr)_auto]">
                      <Input
                        className="h-11 bg-background uppercase"
                        disabled={isApplyingCoupon}
                        onChange={(event) => setCouponInput(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            handleApplyCoupon();
                          }
                        }}
                        placeholder="Enter code"
                        value={couponInput}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        className="h-11"
                        disabled={isApplyingCoupon || !couponInput.trim() || !checkoutItems.length}
                        onClick={handleApplyCoupon}
                      >
                        {isApplyingCoupon ? <Loader2 className="size-4 animate-spin" /> : "Apply"}
                      </Button>
                    </div>
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between gap-3 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-xs">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-foreground">{appliedCoupon.coupon_code}</p>
                          <p className="text-muted-foreground">
                            {appliedCoupon.coupon_type === "FREE_SHIPPING"
                              ? `Free shipping: ${formatCurrency(shippingDiscount)}`
                              : `Coupon discount: ${formatCurrency(couponDiscount)}`}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          className="h-8 shrink-0 px-2 text-xs"
                          disabled={isApplyingCoupon}
                          onClick={handleRemoveCoupon}
                        >
                          Remove
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </CollapsibleContent>
              </Collapsible>

              <div className="space-y-3 text-sm">
                <SummaryRow label="Subtotal" value={formatCurrency(checkoutTotalPrice)} />
                <SummaryRow label="Delivery cost" value={formatCurrency(deliveryCost)} />
                {discount > 0 ? <SummaryRow label="Discount" value={`-${formatCurrency(discount)}`} /> : null}
                {shippingDiscount > 0 ? (
                  <SummaryRow label="Shipping coupon" value={`-${formatCurrency(shippingDiscount)}`} />
                ) : null}
                <div className="my-4 border-t border-dashed border-border" />
                <SummaryRow label="Total" value={formatCurrency(grandTotal)} strong />
              </div>
              <div className="mt-5 grid gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Truck className="size-4 text-primary" />
                  Estimated delivery 2-4 business days
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  Your payment and address details stay secure
                </span>
              </div>

              <Label className="mt-5 flex items-start gap-3 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                <Checkbox
                  checked={acceptedTerms}
                  onCheckedChange={(checked) => setAcceptedTerms(!!checked)}
                  className="mt-1"
                />
                <span>
                  I agree to the{" "}
                  <Link className="font-medium text-accent hover:underline" href="/terms">
                    Terms
                  </Link>
                  ,{" "}
                  <Link className="font-medium text-accent hover:underline" href="/privacy-policy">
                    Privacy & Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link className="font-medium text-accent hover:underline" href="/refund">
                    Refund Policy
                  </Link>
                  .
                </span>
              </Label>

              <Button
                type="submit"
                size="lg"
                className="mt-5 h-13 w-full text-sm font-bold uppercase tracking-[0.08em]"
                disabled={isPreviewLoading || isPlacingOrder || !checkoutItems.length || Boolean(previewError)}
              >
                {isPlacingOrder ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Placing order
                  </>
                ) : (
                  <>
                    Place Order
                    <ChevronRight className="size-4" />
                  </>
                )}
              </Button>
            </Panel>
          </aside>
        </div>
      </form>
    </main>
  );
}

function LoginPrompt() {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-foreground">Have an account? Sign in for faster checkout and saved addresses.</p>
      <div className="flex flex-wrap gap-2">
        <Link href="/auth/sign-in">
          <Button type="button" variant="outline" size="sm">
            Login
          </Button>
        </Link>
        <Link href="/auth/sign-up">
          <Button type="button" size="sm">
            Register
          </Button>
        </Link>
      </div>
    </div>
  );
}

function Panel({
  action,
  children,
  compact = false,
  eyebrow,
  icon,
  title,
}: {
  action?: React.ReactNode;
  children: React.ReactNode;
  compact?: boolean;
  eyebrow?: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <Card className="min-w-0 gap-0 border border-border py-0 ring-0">
      <CardHeader className={cn("flex flex-col items-start justify-between gap-3 border-b border-border min-[420px]:flex-row min-[420px]:items-center", compact ? "p-4" : "p-4 sm:p-5")}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            {icon}
          </span>
          <div className="min-w-0">
            <CardTitle className="text-base font-bold tracking-tight text-foreground">{title}</CardTitle>
            {eyebrow && <p className="text-xs text-muted-foreground">{eyebrow}</p>}
          </div>
        </div>
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className={cn(compact ? "p-4" : "p-4 sm:p-5")}>{children}</CardContent>
    </Card>
  );
}

function CheckoutItem({
  canEdit,
  isPending,
  item,
  onQuantityChange,
  onRemove,
}: {
  canEdit: boolean;
  isPending: boolean;
  item: CartItem;
  onQuantityChange: (item: CartItem, quantity: number) => Promise<void>;
  onRemove: (item: CartItem) => Promise<void>;
}) {
  const imageUrl = item.product.images?.[0];
  const lineTotal = item.total ?? item.price * item.quantity;
  const lineDiscount = item.discount ?? 0;
  const lineSubtotal = item.subtotal ?? lineTotal + lineDiscount;
  const availableQuantity = item.variant?.stock_quantity ?? item.product.stock_quantity ?? 0;
  const isAtStockLimit = item.quantity >= availableQuantity;
  const discountPercent =
    item.compare_at_price && item.compare_at_price > item.price
      ? Math.round(((item.compare_at_price - item.price) / item.compare_at_price) * 100)
      : 0;

  return (
    <div className={cn("grid grid-cols-[4rem_minmax(0,1fr)] gap-3 py-4 first:pt-0 last:pb-0 min-[420px]:flex", isPending && "opacity-60")}>
      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary/40">
        <img src={getImageUrl(imageUrl)} alt={item.product.name} loading="lazy" className="h-full w-full object-contain" />
        {discountPercent > 0 ? (
          <div className="absolute left-1 top-1 rounded-full border border-accent/25 bg-background/85 px-1.5 py-0.5 text-[8px] font-medium uppercase leading-none text-accent shadow-sm backdrop-blur-sm">
            {discountPercent}%
          </div>
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <div className="grid gap-2 min-[420px]:flex min-[420px]:items-start min-[420px]:justify-between min-[420px]:gap-3">
          <div className="min-w-0">
            <Link href={getProductUrl(item.product)} className="line-clamp-2 text-sm font-semibold text-foreground hover:text-primary">
              {item.product.name}
            </Link>
            {item.variant?.variant?.length ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {item.variant.variant.map((variant) => `${variant.name}: ${variant.value}`).join(" / ")}
              </p>
            ) : null}
          </div>
          <div className="text-left min-[420px]:shrink-0 min-[420px]:text-right">
            <p className="text-sm font-bold text-foreground">{formatCurrency(lineTotal)}</p>
            {lineDiscount > 0 ? (
              <p className="mt-1 text-xs text-muted-foreground line-through">{formatCurrency(lineSubtotal)}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
          {canEdit ? (
            <>
              <div className="flex h-9 items-center rounded-lg border border-border bg-background shadow-sm">
                <Button
                  aria-label="Decrease quantity"
                  disabled={isPending}
                  onClick={() => onQuantityChange(item, item.quantity - 1)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Minus className="size-3.5" />
                </Button>
                <span className="min-w-8 text-center text-sm font-semibold text-foreground">{item.quantity}</span>
                <Button
                  aria-label="Increase quantity"
                  disabled={isPending || isAtStockLimit}
                  onClick={() => onQuantityChange(item, item.quantity + 1)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Plus className="size-3.5" />
                </Button>
              </div>
              <button
                aria-label={`Remove ${item.product.name}`}
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                disabled={isPending}
                onClick={() => onRemove(item)}
                type="button"
              >
                <Trash2 className="size-4" />
              </button>
            </>
          ) : (
            <span className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground">
              Qty {item.quantity}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function SavedAddressOption({ address }: { address: Address }) {
  const locality = [address.area, address.city, address.district].filter(Boolean).join(", ");

  return (
    <Label className="flex cursor-pointer items-start gap-4 rounded-lg border border-border bg-background p-4 shadow-sm transition-colors hover:border-primary/60 has-data-[checked]:border-primary has-data-[checked]:bg-primary/5">
      <RadioGroupItem className="mt-1 border-primary text-primary" value={address._id} />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-foreground">{address.label || "Saved Address"}</span>
          {address.is_default ? (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
              Default
            </span>
          ) : null}
        </span>
        <span className="mt-2 block text-sm font-semibold text-foreground">{address.full_name}</span>
        <span className="mt-1 block text-xs leading-5 text-muted-foreground">{address.phone}</span>
        <span className="mt-1 block text-xs leading-5 text-muted-foreground">
          {address.address_line}
          {locality ? `, ${locality}` : ""}
        </span>
      </span>
    </Label>
  );
}

function PaymentOption({ icon, value }: { icon: React.ReactNode; value: PaymentMethod }) {
  return (
    <Label className="flex cursor-pointer items-start gap-3 rounded-lg border border-primary/35 bg-background p-4 shadow-sm transition-colors hover:border-primary/60 has-data-[checked]:border-primary has-data-[checked]:bg-primary/5 sm:items-center sm:gap-4">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold leading-5 text-foreground">Cash on Delivery (COD)</span>
        <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">
          Pay with cash when your order is delivered
        </span>
      </span>
      <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary sm:inline-flex">
        Recommended
      </span>
      <RadioGroupItem className="mt-1 border-primary text-primary sm:mt-0" value={value} />
    </Label>
  );
}

function Field({ children, className, icon }: { children: React.ReactNode; className?: string; icon: React.ReactNode }) {
  return (
    <div className={cn("relative", className)}>
      <span className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-muted-foreground">
        {icon}
      </span>
      {children}
    </div>
  );
}

function SummaryRow({ label, strong, value }: { label: string; strong?: boolean; value: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-3", strong && "text-base font-bold text-foreground")}>
      <span className={cn("text-muted-foreground", strong && "text-foreground")}>{label}</span>
      <span className="text-right font-semibold text-foreground">{value}</span>
    </div>
  );
}

function LoadingCart({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center", compact ? "h-24" : "h-44")}>
      <Loader2 className="size-8 animate-spin text-primary" />
    </div>
  );
}

function CheckoutError({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-5 text-sm text-destructive">
      {message}
    </div>
  );
}

function EmptyCart({ isBuyNowCheckout }: { isBuyNowCheckout: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-secondary/40 px-6 py-12 text-center">
      <ShoppingBag className="mb-3 size-10 text-primary" />
      <h3 className="text-lg font-bold text-foreground">
        {isBuyNowCheckout ? "No item selected" : "Your cart is empty"}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {isBuyNowCheckout
          ? "Choose a product before continuing to checkout."
          : "Add products to your cart before continuing to checkout."}
      </p>
      <Link href="/" className="mt-5">
        <Button type="button" variant="secondary">
          Continue Shopping
        </Button>
      </Link>
    </div>
  );
}
