export type DealStatus = "awaiting_payment" | "funds_locked" | "in_delivery" | "completed";

export type Deal = {
  code: string;
  status: DealStatus;
  businessName: string;
  verified: boolean;
  productName: string;
  productDetail: string;
  quantity: number;
  amount: number;
  currency: "NGN";
  messagePreview: string;
  createdLabel: string;
};

export const sampleDeals: Record<string, Deal> = {
  demo: {
    code: "demo",
    status: "awaiting_payment",
    businessName: "Chioma Bags",
    verified: true,
    productName: "Ankara tote bags",
    productDetail: "Handmade Ankara tote, navy and gold print",
    quantity: 2,
    amount: 36000,
    currency: "NGN",
    messagePreview:
      "Chioma Bags · 2 Ankara tote bags · ₦36,000\nPay on Fege. Your money stays held until you confirm delivery.\nContract page: fege.africa/c/demo",
    createdLabel: "Sent just now",
  },
};

export const dealCopy = {
  safety: "Your payment stays held until you confirm the goods.",
  protectionTitle: "You are right to wait for the goods",
  protectionBody:
    "The seller is right to want pay before they send them. Fege holds the middle. You open the official contract page, add your phone, review and accept the terms, pay securely, track fulfilment, then confirm only when you see the goods. If something is wrong, report it before the check window ends and we review the evidence.",
  steps: [
    {
      title: "Review and add your phone",
      text: "Open the official contract page in the chat. Add your phone, then check the seller, the goods, the price and the conditions. Accept only when the terms are clear.",
    },
    {
      title: "Pay securely",
      text: "Your payment is held under the contract until you confirm the goods.",
    },
    {
      title: "Track fulfilment",
      text: "Follow delivery and keep the milestones in view until the goods arrive.",
    },
    {
      title: "Confirm and release",
      text: "Confirm when you see the goods, or wait for the check window. If there is a problem, raise a dispute with evidence.",
    },
  ],
  payCta: "Pay securely with Fege",
} as const;

export function getDeal(code: string): Deal {
  return sampleDeals[code] ?? {
    ...sampleDeals.demo,
    code,
  };
}
