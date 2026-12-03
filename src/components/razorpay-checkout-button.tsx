"use client";

import { useState } from "react";
import { CreditCard, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";

type RazorpaySuccessResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayFailedResponse = {
  error?: {
    description?: string;
    reason?: string;
  };
};

type RazorpayInstance = {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailedResponse) => void,
  ) => void;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
  modal?: {
    ondismiss?: () => void;
  };
  theme?: {
    color?: string;
  };
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

type Props = {
  amountInRupees: number;
  description: string;
  label?: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  className?: string;
  onSuccess?: (paymentId: string) => void;
};

export function RazorpayCheckoutButton({
  amountInRupees,
  description,
  label,
  variant = "navy",
  size = "lg",
  className,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  const handleCheckout = async () => {
    setStatus(null);
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      setStatus({
        type: "error",
        message: "Payment gateway key is not configured.",
      });
      return;
    }

    if (typeof window === "undefined" || !window.Razorpay) {
      setStatus({
        type: "error",
        message: "Razorpay checkout is still loading. Please try again in a moment.",
      });
      return;
    }

    const amountPaise = Math.round(amountInRupees * 100);
    if (amountPaise < 100) {
      setStatus({
        type: "error",
        message: "Minimum order amount is ₹1.",
      });
      return;
    }

    setLoading(true);
    try {
      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountPaise,
          currency: "INR",
          receipt: `dnest_${Date.now()}`,
        }),
      });

      const orderData = (await orderRes.json()) as {
        order_id?: string;
        amount?: number;
        currency?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderData.order_id) {
        setStatus({
          type: "error",
          message: orderData.error ?? "Unable to initiate payment order.",
        });
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: keyId,
        amount: orderData.amount ?? amountPaise,
        currency: orderData.currency ?? "INR",
        name: "D’nest Chocolates",
        description,
        order_id: orderData.order_id,
        theme: { color: "#183A63" },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setStatus({
              type: "info",
              message: "Payment cancelled.",
            });
          },
        },
        handler: async (response) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = (await verifyRes.json()) as {
              verified?: boolean;
              payment_id?: string;
              error?: string;
            };

            if (!verifyRes.ok || !verifyData.verified) {
              setStatus({
                type: "error",
                message:
                  verifyData.error ?? "Payment signature verification failed.",
              });
              return;
            }

            setStatus({
              type: "success",
              message: `Payment verified! Ref: ${response.razorpay_payment_id}`,
            });
            onSuccess?.(response.razorpay_payment_id);
          } catch {
            setStatus({
              type: "error",
              message: "Network error while verifying payment.",
            });
          } finally {
            setLoading(false);
          }
        },
      });

      rzp.on("payment.failed", (response) => {
        setLoading(false);
        setStatus({
          type: "error",
          message:
            response.error?.description ??
            "Payment failed. Please try another method.",
        });
      });

      rzp.open();
    } catch {
      setLoading(false);
      setStatus({
        type: "error",
        message: "Something went wrong while starting checkout.",
      });
    }
  };

  return (
    <div className={className}>
      <Button
        type="button"
        variant={variant}
        size={size}
        disabled={loading}
        onClick={handleCheckout}
        className="w-full"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <CreditCard className="h-4 w-4" />
            <span>
              {label ?? `Pay ₹${amountInRupees.toLocaleString("en-IN")}`}
            </span>
          </>
        )}
      </Button>

      {status && (
        <p
          role="status"
          className={`mt-2 flex items-center gap-1.5 text-xs leading-snug ${
            status.type === "success"
              ? "text-emerald-700 font-medium"
              : status.type === "error"
                ? "text-red-600 font-medium"
                : "text-[#542D29]"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{status.message}</span>
        </p>
      )}
    </div>
  );
}
