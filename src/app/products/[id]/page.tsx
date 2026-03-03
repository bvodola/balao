import { Suspense } from "react";

import type { Product, ProductVariant } from "@/db/schema";
import { VariantSelector } from "./variant-selector";

type ProductWithVariants = Product & {
  variants: ProductVariant[];
};

async function getProductWithVariants(id: string): Promise<ProductWithVariants> {
  // TODO: Substituir por consulta real via Drizzle.
  const mockProduct: ProductWithVariants = {
    id,
    name: "Kit Blocos Coloridos Balão",
    description:
      "Um conjunto lúdico de blocos coloridos para estimular a criatividade das crianças.",
    categoryId: null,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    variants: [
      {
        id: "variant-azul",
        productId: id,
        sku: "BALAO-BLOCOS-AZUL",
        priceInCents: 7990,
        stockQuantity: 5,
        attributes: { cor: "Azul Céu", tamanho: "Médio" },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "variant-rosa",
        productId: id,
        sku: "BALAO-BLOCOS-ROSA",
        priceInCents: 7990,
        stockQuantity: 2,
        attributes: { cor: "Rosa Choque", tamanho: "Médio" },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  };

  return mockProduct;
}

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage(props: PageProps) {
  const params = await props.params;

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 md:flex-row">
      <section className="h-64 flex-1 rounded-3xl bg-gradient-to-br from-balloon-sky/80 via-balloon-candy/70 to-balloon-sun/80 shadow-playful" />

      <section className="flex-1 space-y-6">
        <Suspense fallback={<ProductDetailsSkeleton />}>
          <ProductDetails id={params.id} />
        </Suspense>
      </section>
    </main>
  );
}

async function ProductDetails({ id }: { id: string }) {
  const product = await getProductWithVariants(id);

  return <VariantSelector product={product} />;
}

function ProductDetailsSkeleton() {
  return (
    <div className="space-y-4 rounded-3xl bg-card p-6 shadow-playful">
      <div className="space-y-2">
        <div className="h-6 w-2/3 animate-pulse rounded-xl bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-xl bg-muted" />
        <div className="h-4 w-5/6 animate-pulse rounded-xl bg-muted" />
      </div>

      <div className="space-y-3">
        <div className="h-3 w-32 animate-pulse rounded-full bg-muted" />
        <div className="flex gap-2">
          <div className="h-8 w-16 animate-pulse rounded-full bg-muted" />
          <div className="h-8 w-16 animate-pulse rounded-full bg-muted" />
          <div className="h-8 w-16 animate-pulse rounded-full bg-muted" />
        </div>
      </div>

      <div className="space-y-2 rounded-2xl bg-muted/60 p-4">
        <div className="h-4 w-40 animate-pulse rounded-xl bg-muted" />
        <div className="h-6 w-24 animate-pulse rounded-xl bg-muted" />
      </div>

      <div className="h-10 w-full animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}

