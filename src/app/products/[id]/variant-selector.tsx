"use client";

import * as React from "react";

import type { Product, ProductVariant } from "@/db/schema";

type ProductWithVariants = Product & {
  variants: ProductVariant[];
};

type VariantSelectorProps = {
  product: ProductWithVariants;
};

export function VariantSelector({ product }: VariantSelectorProps) {
  const [selectedVariantId, setSelectedVariantId] = React.useState(
    product.variants[0]?.id ?? "",
  );

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const handleAddToCart = () => {
    // TODO: Substituir por toast (shadcn) real.
    if (typeof window !== "undefined") {
      window.alert("Brinquedo adicionado ao carrinho! 🎈");
    }
  };

  return (
    <div className="space-y-4 rounded-3xl bg-card p-6 shadow-playful">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          {product.name}
        </h1>
        {product.description && (
          <p className="text-sm text-muted-foreground">
            {product.description}
          </p>
        )}
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase text-muted-foreground">
          Escolha sua combinação
        </p>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((variant) => {
            const color = (variant.attributes as Record<string, unknown>).cor;
            const label = typeof color === "string" ? color : variant.sku;
            const isSelected = selectedVariant?.id === variant.id;

            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariantId(variant.id)}
                className={[
                  "rounded-full border px-3 py-1 text-xs font-medium shadow-sm transition",
                  isSelected
                    ? "border-balloon-sky bg-balloon-sky text-primary-foreground"
                    : "border-border bg-muted text-muted-foreground hover:border-balloon-candy hover:bg-accent/10",
                ].join(" ")}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {selectedVariant && (
        <div className="space-y-2 rounded-2xl bg-muted/60 p-4">
          <p className="text-sm font-semibold text-foreground">
            Estoque disponível:{" "}
            <span
              className={
                selectedVariant.stockQuantity > 0
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-destructive"
              }
            >
              {selectedVariant.stockQuantity} unidade
              {selectedVariant.stockQuantity === 1 ? "" : "s"}
            </span>
          </p>
          <p className="text-2xl font-bold text-balloon-candy">
            {(selectedVariant.priceInCents / 100).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!selectedVariant || selectedVariant.stockQuantity <= 0}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-balloon-sun px-4 py-3 text-sm font-semibold text-foreground shadow-playful transition hover:bg-balloon-candy hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60"
      >
        Adicionar ao carrinho
      </button>
    </div>
  );
}

