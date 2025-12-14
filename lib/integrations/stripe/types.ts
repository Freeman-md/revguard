export type BillingSnapshot = {
  customerId: string;
  email: string | null;
  plan: string | null;
  status: string;
  renewalDate: string | null;
  mrr: number;
};
