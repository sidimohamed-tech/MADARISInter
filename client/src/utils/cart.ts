// src/utils/cart.ts
export type CartItem = {
  code: string;
  designation: string;
  qty: number;
  casier?: string;
  stock0?: string;
  stock1?: string;
  appro?: string;
  imagesUrl?: string;
};

const KEY = "cart";

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function addToCart(item: CartItem) {
  const cart = loadCart();
  const idx = cart.findIndex((i) => i.code === item.code);
  if (idx >= 0) {
    cart[idx].qty += item.qty;
  } else {
    cart.push(item);
  }
  saveCart(cart);
}

export function removeFromCart(code: string) {
  const cart = loadCart().filter((i) => i.code !== code);
  saveCart(cart);
}

export function setQty(code: string, qty: number) {
  const cart = loadCart();
  const idx = cart.findIndex((i) => i.code === code);
  if (idx >= 0) {
    cart[idx].qty = Math.max(0, qty);
    if (cart[idx].qty === 0) cart.splice(idx, 1);
    saveCart(cart);
  }
}

export function clearCart() {
  localStorage.removeItem(KEY);
}

export function cartCount(): number {
  return loadCart().reduce((n, i) => n + i.qty, 0);
}
