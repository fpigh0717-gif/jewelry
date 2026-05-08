export type TossPaymentPayload = {
  orderId: string;
  amount: number;
  orderName: string;
  customerEmail: string;
};

export async function requestTossPayment(payload: TossPaymentPayload) {
  return {
    provider: "tosspay",
    status: "ready",
    successUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=success&orderId=${payload.orderId}`,
    failUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=fail&orderId=${payload.orderId}`,
    ...payload
  };
}
