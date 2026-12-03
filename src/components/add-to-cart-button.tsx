"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";
import type { VariantProps } from "class-variance-authority";

type Props = {
  slug: string;
  label?: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  className?: string;
};

export function AddToCartButton({
  slug,
  label = "ADD TO CART",
  variant = "navy",
  size = "lg",
  className,
}: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem(slug, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleClick}
      className={`transition-all duration-200 ${added ? "scale-[0.98]" : ""} ${className ?? ""}`}
    >
      {added ? (
        <>
          <Check className="h-4 w-4" />
          <span>ADDED TO CART</span>
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" />
          <span>{label}</span>
        </>
      )}
    </Button>
  );
}
