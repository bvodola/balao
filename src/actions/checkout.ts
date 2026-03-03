'use server';

import { z } from "zod";

import { NewOrder, orders } from "@/db/schema";

/**
 * TODO: Substituir por instância real do Drizzle quando o client estiver disponível.
 */
const db: unknown = null;

const checkoutItemSchema = z.object({
  variantSku: z.string().min(1),
  quantity: z.number().int().positive(),
});

const checkoutSchema = z.object({
  customerId: z.string().uuid().optional(),
  paymentMethod: z.enum(["pix", "card"]),
  items: z.array(checkoutItemSchema).min(1),
  shippingCostInCents: z.number().int().nonnegative(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export type CheckoutResult = {
  ok: true;
  orderId: string;
  asaasChargeId: string;
} | {
  ok: false;
  error: string;
};

export async function createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
  try {
    const payload = checkoutSchema.parse(input);

    // Simulação de criação de cobrança no Asaas
    const simulatedAsaasChargeId = `asaas_${Math.random().toString(36).slice(2, 10)}`;

    const totalItemsInCents = payload.items.reduce(
      (acc, item) => acc + 1000 * item.quantity,
      0,
    );

    const newOrder: NewOrder = {
      userId: payload.customerId,
      status: "pending",
      asaasId: simulatedAsaasChargeId,
      totalPriceInCents: totalItemsInCents + payload.shippingCostInCents,
      shippingCostInCents: payload.shippingCostInCents,
      trackingCode: null,
    };

    // A lógica de estoque deve ser feita a partir do SKU da variante.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const database = db as any;
    let orderId = "";

    if (database) {
      const [inserted] = await database
        .insert(orders)
        .values(newOrder)
        .returning({
          id: orders.id,
        });

      orderId = inserted.id;
    } else {
      orderId = `order_${Math.random().toString(36).slice(2, 10)}`;
    }

    return {
      ok: true,
      orderId,
      asaasChargeId: simulatedAsaasChargeId,
    };
  } catch (error) {
    console.error("[CHECKOUT_ERROR]", error);

    return {
      ok: false,
      error: "Erro ao processar checkout",
    };
  }
}

