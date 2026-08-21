export const PAYMENT_STATUSES = ["pending", "approved", "rejected", "refunded", "cancelled"] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

const ALLOWED_TRANSITIONS: Record<PaymentStatus, readonly PaymentStatus[]> = {
  pending: ["approved", "rejected", "cancelled"],
  approved: ["refunded", "cancelled"],
  rejected: [],
  refunded: [],
  cancelled: [],
};

export function canTransitionPayment(from: PaymentStatus, to: PaymentStatus) {
  return from === to || ALLOWED_TRANSITIONS[from].includes(to);
}

export function activatesService(status: PaymentStatus) {
  return status === "approved";
}

export function suspendsService(status: PaymentStatus) {
  return status === "rejected" || status === "refunded" || status === "cancelled";
}
