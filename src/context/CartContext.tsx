'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductSize, ProductMaterial, FrameOption } from '@/types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, size: ProductSize, material: ProductMaterial, frame: FrameOption, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  subtotal: number;
  discountAmount: number;
  appliedPromo: string | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  shippingAmount: number;
  freeShippingThreshold: number;
  amountAwayFromFreeShipping: number;
  taxAmount: number;
  total: number;
  itemCount: number;
  toastMessage: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [discountFlat, setDiscountFlat] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('homie_cart');
      if (saved) {
        setItems(JSON.parse(saved));
      }
      const savedPromo = localStorage.getItem('homie_promo');
      if (savedPromo) {
        if (savedPromo === 'HOMIE10') {
          setAppliedPromo('HOMIE10');
          setDiscountPercent(10);
        } else if (savedPromo === 'ARTLOVER') {
          setAppliedPromo('ARTLOVER');
          setDiscountFlat(20);
        } else if (savedPromo === 'COLLECTOR') {
          setAppliedPromo('COLLECTOR');
          setDiscountPercent(15);
        }
      }
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('homie_cart', JSON.stringify(items));
      } catch {
        // ignore
      }
    }
  }, [items, isLoaded]);

  const addItem = (
    product: Product,
    size: ProductSize,
    material: ProductMaterial,
    frame: FrameOption,
    quantity: number = 1
  ) => {
    const unitPrice = product.basePrice + size.priceModifier + material.priceModifier + frame.priceModifier;
    const lineId = `${product.id}-${size.id}-${material.id}-${frame.id}`;

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === lineId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          id: lineId,
          productId: product.id,
          slug: product.slug,
          title: product.title,
          categoryLabel: product.categoryLabel,
          image: product.images.primary,
          size,
          material,
          frame,
          unitPrice,
          quantity,
        };
        return [...prev, newItem];
      }
    });

    setToastMessage(`“${product.title}” added to your cart.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);

    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const applyPromoCode = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (code === 'HOMIE10') {
      setAppliedPromo('HOMIE10');
      setDiscountPercent(10);
      setDiscountFlat(0);
      localStorage.setItem('homie_promo', 'HOMIE10');
      return { success: true, message: '10% Collector discount applied!' };
    } else if (code === 'ARTLOVER') {
      setAppliedPromo('ARTLOVER');
      setDiscountFlat(20);
      setDiscountPercent(0);
      localStorage.setItem('homie_promo', 'ARTLOVER');
      return { success: true, message: '$20 Gallery voucher applied!' };
    } else if (code === 'COLLECTOR') {
      setAppliedPromo('COLLECTOR');
      setDiscountPercent(15);
      setDiscountFlat(0);
      localStorage.setItem('homie_promo', 'COLLECTOR');
      return { success: true, message: '15% Archival patron discount applied!' };
    } else {
      return { success: false, message: 'Invalid promo code. Try HOMIE10 or ARTLOVER' };
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    setDiscountPercent(0);
    setDiscountFlat(0);
    try {
      localStorage.removeItem('homie_promo');
    } catch {
      // ignore
    }
  };

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  let discountAmount = 0;
  if (discountPercent > 0) {
    discountAmount = (subtotal * discountPercent) / 100;
  } else if (discountFlat > 0) {
    discountAmount = Math.min(discountFlat, subtotal);
  }

  const freeShippingThreshold = 200;
  const shippingAmount = subtotal > 0 && subtotal >= freeShippingThreshold ? 0 : subtotal > 0 ? 25 : 0;
  const amountAwayFromFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const taxAmount = Math.round((subtotal - discountAmount) * 0.05 * 100) / 100;
  const total = Math.max(0, subtotal - discountAmount + shippingAmount + taxAmount);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        subtotal,
        discountAmount,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        shippingAmount,
        freeShippingThreshold,
        amountAwayFromFreeShipping,
        taxAmount,
        total,
        itemCount,
        toastMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
