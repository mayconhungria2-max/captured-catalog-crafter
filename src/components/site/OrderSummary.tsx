import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { couponDiscount, findCoupon, hasFreeShipping, subtotalOf } from "@/lib/cart-math";
import { SHIPPING_SUMMARY, TAX_SUMMARY } from "@/lib/store-config";
import { formatEUR } from "@/lib/format";
import { useShop } from "@/lib/shop-store";
export function useTotals() {
  const { resolved, coupon } = useShop();
  const subtotal = subtotalOf(resolved);
  const discount = couponDiscount(subtotal, coupon);
  const total = subtotal === null ? null : Math.round((subtotal - discount) * 100) / 100;
  return { subtotal, discount, total, freeShipping: hasFreeShipping(total) };
}
export function CouponForm({ embedded = false }: { embedded?: boolean }) {
  const { coupon, setCoupon } = useShop();
  const [code, setCode] = useState("");
  function apply() {
    const c = findCoupon(code);
    if (!c) {
      toast.error("Este código no está disponible para la tienda europea.");
      return;
    }
    setCoupon(c.code);
    toast.success("Código aplicado");
  }
  if (coupon)
    return (
      <div className="flex items-center justify-between text-sm">
        <span>Código: {coupon}</span>
        <Button type="button" variant="link" onClick={() => setCoupon(null)}>
          Eliminar
        </Button>
      </div>
    );
  const content = (
    <>
      <label htmlFor="coupon" className="sr-only">
        Código promocional
      </label>
      <input
        id="coupon"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Código promocional"
        className="h-10 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-sm"
      />
      <Button
        type={embedded ? "button" : "submit"}
        variant="outline"
        className="rounded-full"
        onClick={embedded ? apply : undefined}
      >
        Aplicar
      </Button>
    </>
  );
  return embedded ? (
    <div className="flex gap-2">{content}</div>
  ) : (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
    >
      {content}
    </form>
  );
}
export function TotalsBlock() {
  const { subtotal, discount, total, freeShipping } = useTotals();
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex flex-wrap justify-between gap-2">
        <dt>Subtotal</dt>
        <dd>{formatEUR(subtotal)}</dd>
      </div>
      {discount > 0 && (
        <div className="flex justify-between">
          <dt>Descuento</dt>
          <dd>−{formatEUR(discount)}</dd>
        </div>
      )}
      <div className="flex flex-wrap justify-between gap-2">
        <dt>Envío</dt>
        <dd className="text-muted-foreground">
          {freeShipping ? "Gratis" : "Pendiente de confirmar"}
        </dd>
      </div>
      <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-3 font-semibold">
        <dt>Total</dt>
        <dd className="text-wine">
          {total === null
            ? "Pendiente de confirmar"
            : freeShipping
              ? formatEUR(total)
              : `${formatEUR(total)} + envío`}
        </dd>
      </div>
      <p className="text-xs text-muted-foreground">{SHIPPING_SUMMARY}</p>
      <p className="text-xs text-muted-foreground">{TAX_SUMMARY}</p>
      <p className="text-xs text-muted-foreground">Pago seguro con Stripe en euros.</p>
    </dl>
  );
}
