import { NextResponse } from "next/server";
import Razorpay from "razorpay";

type CreateOrderBody = {
  amount?: unknown;
  currency?: unknown;
  receipt?: unknown;
};

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: "Razorpay server credentials are not configured." },
      { status: 401 },
    );
  }

  let body: CreateOrderBody;
  try {
    body = (await request.json()) as CreateOrderBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const amount = Number(body.amount);
  const currency =
    typeof body.currency === "string" && body.currency.trim()
      ? body.currency.trim().toUpperCase()
      : "INR";
  const receipt =
    typeof body.receipt === "string" && body.receipt.trim()
      ? body.receipt.trim().slice(0, 40)
      : `dnest_${Date.now()}`;

  if (!Number.isInteger(amount) || amount < 100) {
    return NextResponse.json(
      { error: "Amount must be an integer of at least 100 paise." },
      { status: 400 },
    );
  }

  try {
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt,
    });

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err: unknown) {
    const statusCode =
      typeof err === "object" &&
      err !== null &&
      "statusCode" in err &&
      typeof (err as { statusCode?: unknown }).statusCode === "number"
        ? (err as { statusCode: number }).statusCode
        : 500;

    if (statusCode === 401) {
      return NextResponse.json(
        { error: "Razorpay authentication failed." },
        { status: 401 },
      );
    }

    return NextResponse.json(
      { error: "Failed to create Razorpay order." },
      { status: 500 },
    );
  }
}
