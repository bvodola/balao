# Balão dos Brinquedos - Arquitetura de Software

## 1. Data Schema (Supabase + Drizzle)
- `products`: id, name, description, category_id, is_active.
- `product_variants`: id, product_id, sku (unique), price_in_cents, stock_quantity, attributes (jsonb - cor, tamanho, faixa_etaria).
- `orders`: id, user_id, status (pending, paid, processing, shipped, cancelled), asaas_id, total_price, shipping_cost, tracking_code.

## 2. Fluxo de Integração
### Pagamento (Asaas)
- Checkout gera cobrança -> Usuário paga -> Webhook recebe confirmação -> Atualiza `orders` -> Dispara sync para Base.com.

### Estoque (Base.com)
- Webhook da Base.com envia SKU e novo estoque -> App localiza `product_variants` pelo SKU -> Atualiza `stock_quantity`.

### Frete (Melhor Envio)
- Usuário insere CEP -> App chama API Melhor Envio com pesos/dimensões das variantes no carrinho -> Retorna opções.