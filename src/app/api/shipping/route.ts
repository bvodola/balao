import { NextResponse } from "next/server";
import { z } from "zod";

const shippingRequestSchema = z.object({
  cep: z.string().min(8),
});

export type ShippingRequest = z.infer<typeof shippingRequestSchema>;

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = shippingRequestSchema.parse(json);

    const options = [
      {
        id: "melhorenvio_economico",
        name: "Entrega Econômica",
        service: "PAC",
        company: "Correios",
        delivery_time: {
          min: 5,
          max: 9,
        },
        price_in_cents: 1990,
        destination_zip_code: payload.cep,
      },
      {
        id: "melhorenvio_express",
        name: "Entrega Expressa",
        service: "SEDEX",
        company: "Correios",
        delivery_time: {
          min: 2,
          max: 4,
        },
        price_in_cents: 3490,
        destination_zip_code: payload.cep,
      },
    ];

    return NextResponse.json({ options });
  } catch (error) {
    console.error("[SHIPPING_ERROR]", error);

    return NextResponse.json(
      { error: "Invalid shipping request" },
      { status: 400 },
    );
  }
}

