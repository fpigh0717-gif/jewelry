export type KakaoPayPayload = {
  orderId: string;
  amount: number;
  itemName: string;
  quantity: number;
};

export async function requestKakaoPay(payload: KakaoPayPayload) {
  return {
    provider: "kakaopay",
    status: "ready",
    approvalUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=success&orderId=${payload.orderId}`,
    cancelUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=cancel`,
    failUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=fail`,
    ...payload
  };
}
