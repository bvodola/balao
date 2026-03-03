import { NextResponse } from "next/server";
import { z } from "zod";

import { productVariants } from "@/db/schema";

/**
 * TODO: Substituir por instância real do Drizzle quando o client estiver disponível.
 */
const db: unknown = null;

const baseWebhookSchema = z.object({
  sku: z.string().min(1),
  stock_quantity: z.number().int().nonnegative(),
  price_in_cents: z.number().int().nonnegative().optional(),
});

export type BaseWebhookPayload = z.infer<typeof baseWebhookSchema>;

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = baseWebhookSchema.parse(json);

    // A sincronização de estoque é feita estritamente via SKU da variante.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const database = db as any;

    if (database) {
      await database
        .update(productVariants)
        .set({
          stockQuantity: payload.stock_quantity,
          ...(payload.price_in_cents != null && {
            priceInCents: payload.price_in_cents,
          }),
        })
        .where(productVariants.sku.eq(payload.sku));
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[BASE_WEBHOOK_ERROR]", error);

    return NextResponse.json(
      { ok: false, error: "Invalid payload" },
      { status: 400 },
    );
  }
}

