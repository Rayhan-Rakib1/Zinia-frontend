"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Edit2, Loader2, MapPin, Plus, Star, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiClient } from "@/lib/api/client";
import type { Address, AddressFormData } from "@/types/api/address.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const emptyForm: AddressFormData = {
  label: "Home",
  full_name: "",
  phone: "",
  district: "",
  city: "",
  area: "",
  address_line: "",
  is_default: false,
};

function addressToForm(address: Address): AddressFormData {
  return {
    label: address.label || "Home",
    full_name: address.full_name || "",
    phone: address.phone || "",
    district: address.district || "",
    city: address.city || "",
    area: address.area || "",
    address_line: address.address_line || "",
    is_default: address.is_default,
  };
}

function cleanPayload(form: AddressFormData) {
  return {
    label: form.label.trim() || "Home",
    full_name: form.full_name.trim(),
    phone: form.phone.trim(),
    district: form.district.trim(),
    city: form.city.trim() || form.district.trim(),
    area: form.area.trim() || null,
    address_line: form.address_line.trim(),
    is_default: form.is_default,
  };
}

function addressLine(address: Address) {
  return [address.address_line, address.area, address.city, address.district].filter(Boolean).join(", ");
}

function FormField({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}

export function AddressManager({ initialAddresses }: { initialAddresses: Address[] }) {
  const router = useRouter();
  const [addresses, setAddresses] = useState(initialAddresses);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [deletingAddress, setDeletingAddress] = useState<Address | null>(null);
  const [form, setForm] = useState<AddressFormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [defaultAddressId, setDefaultAddressId] = useState<string | null>(null);
  const [deletingAddressId, setDeletingAddressId] = useState<string | null>(null);

  const sortedAddresses = useMemo(
    () => [...addresses].sort((a, b) => Number(b.is_default) - Number(a.is_default)),
    [addresses]
  );

  const refreshData = () => {
    router.refresh();
  };

  const loadAddresses = async () => {
    const response = await apiClient.get<Address[]>("/address/my-addresses");
    setAddresses(response.data.data || []);
  };

  const openCreateForm = () => {
    setEditingAddress(null);
    setForm({ ...emptyForm, is_default: addresses.length === 0 });
    setFormOpen(true);
  };

  const openEditForm = (address: Address) => {
    setEditingAddress(address);
    setForm(addressToForm(address));
    setFormOpen(true);
  };

  const openDeleteDialog = (address: Address) => {
    setDeletingAddress(address);
    setDeleteOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.full_name.trim() || !form.phone.trim() || !form.district.trim() || !form.address_line.trim()) {
      toast.error("Full name, phone, district, and address are required");
      return;
    }

    setSaving(true);

    try {
      const payload = cleanPayload(form);
      const response = editingAddress
        ? await apiClient.patch<Address, typeof payload>(`/address/my-addresses/${editingAddress._id}`, payload)
        : await apiClient.post<Address, typeof payload>("/address/my-addresses", payload);

      const savedAddress = response.data.data;
      setAddresses((current) => {
        const next = editingAddress
          ? current.map((address) => (address._id === savedAddress._id ? savedAddress : address))
          : [savedAddress, ...current];

        if (!savedAddress.is_default) return next;
        return next.map((address) => ({
          ...address,
          is_default: address._id === savedAddress._id,
        }));
      });

      setFormOpen(false);
      setEditingAddress(null);
      toast.success(editingAddress ? "Address updated" : "Address added");
      refreshData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save address");
    } finally {
      setSaving(false);
    }
  };

  const handleMakeDefault = async (address: Address) => {
    if (address.is_default) return;

    setDefaultAddressId(address._id);

    try {
      const response = await apiClient.patch<Address>(`/address/my-addresses/${address._id}/default`);
      const defaultAddress = response.data.data;

      setAddresses((current) =>
        current.map((item) => ({
          ...item,
          is_default: item._id === defaultAddress._id,
        }))
      );
      toast.success("Default address updated");
      refreshData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update default address");
    } finally {
      setDefaultAddressId(null);
    }
  };

  const handleDelete = async () => {
    if (!deletingAddress) return;

    setDeletingAddressId(deletingAddress._id);

    try {
      await apiClient.delete(`/address/my-addresses/${deletingAddress._id}`);
      await loadAddresses();
      setDeleteOpen(false);
      setDeletingAddress(null);
      toast.success("Address removed");
      refreshData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to remove address");
    } finally {
      setDeletingAddressId(null);
    }
  };

  return (
    <>
      <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Delivery</p>
            <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">My Addresses</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Save delivery locations and choose which one appears first at checkout.
            </p>
          </div>
          <Button onClick={openCreateForm} className="w-full gap-2 sm:w-auto">
            <Plus className="size-4" />
            Add Address
          </Button>
        </div>
      </div>

      {sortedAddresses.length === 0 ? (
        <div className="rounded-xl border border-black/10 bg-white px-5 py-14 text-center shadow-sm">
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h2 className="mb-3 text-2xl font-semibold text-foreground">No addresses yet</h2>
          <p className="mx-auto mb-8 max-w-md text-muted-foreground">
            Add your delivery address so checkout is faster next time.
          </p>
          <Button onClick={openCreateForm} className="gap-2">
            <Plus className="size-4" />
            Add Address
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {sortedAddresses.map((address) => {
            const settingDefault = defaultAddressId === address._id;
            const deleting = deletingAddressId === address._id;

            return (
              <article key={address._id} className="rounded-xl border border-black/10 bg-white shadow-sm">
                <div className="border-b border-border/70 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-foreground">{address.label || "Address"}</h2>
                        {address.is_default && (
                          <Badge className="border-none bg-green-100 px-2.5 py-0.5 font-medium text-green-800 hover:bg-green-100">
                            <CheckCircle2 className="mr-1 size-3.5" />
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-muted-foreground">
                        {address.full_name} · {address.phone}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant={address.is_default ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => handleMakeDefault(address)}
                      disabled={address.is_default || settingDefault}
                      className="w-full gap-2 sm:w-auto"
                    >
                      {settingDefault ? <Loader2 className="size-3.5 animate-spin" /> : <Star className="size-3.5" />}
                      {address.is_default ? "Default" : "Make Default"}
                    </Button>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="min-h-12 text-sm leading-6 text-muted-foreground">{addressLine(address)}</p>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Button type="button" variant="outline" size="sm" onClick={() => openEditForm(address)} className="gap-2">
                      <Edit2 className="size-3.5" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => openDeleteDialog(address)}
                      disabled={deleting}
                      className="gap-2"
                    >
                      {deleting ? <Loader2 className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />}
                      Remove
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingAddress ? "Edit Address" : "Add Address"}</DialogTitle>
            <DialogDescription>Update the receiver and delivery location for checkout.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="label" label="Label">
                <Input id="label" value={form.label} onChange={(event) => setForm((current) => ({ ...current, label: event.target.value }))} placeholder="Home" />
              </FormField>
              <FormField id="full_name" label="Full Name">
                <Input id="full_name" value={form.full_name} onChange={(event) => setForm((current) => ({ ...current, full_name: event.target.value }))} required />
              </FormField>
              <FormField id="phone" label="Phone">
                <Input id="phone" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} required />
              </FormField>
              <FormField id="district" label="District">
                <Input id="district" value={form.district} onChange={(event) => setForm((current) => ({ ...current, district: event.target.value }))} required />
              </FormField>
              <FormField id="city" label="City">
                <Input id="city" value={form.city} onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))} />
              </FormField>
              <FormField id="area" label="Area">
                <Input id="area" value={form.area} onChange={(event) => setForm((current) => ({ ...current, area: event.target.value }))} />
              </FormField>
            </div>

            <FormField id="address_line" label="Address">
              <Textarea
                id="address_line"
                value={form.address_line}
                onChange={(event) => setForm((current) => ({ ...current, address_line: event.target.value }))}
                placeholder="House, road, block, landmark"
                required
              />
            </FormField>

            <button
              type="button"
              onClick={() => setForm((current) => ({ ...current, is_default: !current.is_default }))}
              className="flex w-fit items-center gap-2 rounded-lg border border-primary/40 px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-pressed={form.is_default}
            >
              <span className={`flex size-4 items-center justify-center rounded-full border ${form.is_default ? "border-primary bg-primary text-primary-foreground" : "border-primary/50"}`}>
                {form.is_default && <CheckCircle2 className="size-3" />}
              </span>
              Make this my default address
            </button>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)} disabled={saving}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving} className="gap-2">
                {saving && <Loader2 className="size-4 animate-spin" />}
                {editingAddress ? "Save Changes" : "Add Address"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Address?</DialogTitle>
            <DialogDescription>
              {deletingAddress?.is_default
                ? "Your most recently updated remaining address will become the default after this is removed."
                : "This address will be removed from your saved delivery addresses."}
            </DialogDescription>
          </DialogHeader>
          {deletingAddress && (
            <div className="rounded-lg border border-border/70 bg-secondary/45 p-3 text-sm text-muted-foreground">
              {addressLine(deletingAddress)}
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteOpen(false)} disabled={Boolean(deletingAddressId)}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={handleDelete} disabled={Boolean(deletingAddressId)} className="gap-2">
              {deletingAddressId && <Loader2 className="size-4 animate-spin" />}
              Remove Address
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
