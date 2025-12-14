import type Stripe from "stripe";
import stripe from "./client";
import { BillingSnapshot } from "./types";

export async function fetchStripeBillingSnapshots(): Promise<BillingSnapshot[]> {
  try {
    const { data: subscriptions } = await stripe.subscriptions.list({
      status: "active",
      limit: 100,
      expand: [
        "data.customer",
        "data.items.data.price.product",
      ],
    });

    return subscriptions.map((subscription) => {
      const customer = resolveCustomer(subscription.customer);
      const { product, mrr } = resolveProductAndMrr(subscription);

      return {
        customerId: customer?.id ?? String(subscription.customer),
        email: customer?.email ?? null,
        plan: product?.name ?? null,
        status: subscription.status,
        renewalDate: subscription.current_period_end
          ? new Date(subscription.current_period_end * 1000).toISOString()
          : null,
        mrr,
      };
    });
  } catch (error) {
    console.error("Failed to fetch Stripe billing snapshots", error);
    return [];
  }
}

/* ----------------------------- Helpers ----------------------------- */

function resolveCustomer(
  customer: Stripe.Subscription["customer"]
): Stripe.Customer | null {
  if (typeof customer === "string") return null;
  if ("deleted" in customer) return null;
  return customer;
}

function resolveProductAndMrr(
  subscription: Stripe.Subscription
): { product: Stripe.Product | null; mrr: number } {
  const item = subscription.items.data[0];
  const price = item?.price ?? null;

  const product =
    price && typeof price.product !== "string"
      ? price.product
      : null;

  const mrr =
    price?.unit_amount != null ? price.unit_amount / 100 : 0;

  return { product, mrr };
}
