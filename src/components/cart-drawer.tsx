"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type CartItem = {
  id: string;
  name: string;
  variantLabel: string;
  quantity: number;
  priceInCents: number;
};

export type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
};

export function CartDrawer(props: CartDrawerProps) {
  const { isOpen, onClose, items } = props;

  const totalInCents = items.reduce(
    (sum, item) => sum + item.priceInCents * item.quantity,
    0,
  );

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 transition-opacity",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-card p-4 shadow-playful transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        aria-hidden={!isOpen}
      >
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Carrinho Lateral
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          >
            Fechar
          </button>
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Seu carrinho está vazio. Que tal adicionar alguns brinquedos? 🎈
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.variantLabel} • x{item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-balloon-sky">
                  {(item.priceInCents * item.quantity / 100).toLocaleString(
                    "pt-BR",
                    {
                      style: "currency",
                      currency: "BRL",
                    },
                  )}
                </p>
              </div>
            ))
          )}
        </div>

        <footer className="mt-4 space-y-3 border-t border-border pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">Total</span>
            <span className="text-base font-semibold text-foreground">
              {(totalInCents / 100).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </div>

          <button
            type="button"
            className="inline-flex w-full items-center justify-center rounded-xl bg-balloon-sun px-4 py-2 text-sm font-semibold text-foreground shadow-playful transition hover:bg-balloon-candy hover:text-accent-foreground"
          >
            Finalizar compra
          </button>
        </footer>
      </aside>
    </>
  );
}

