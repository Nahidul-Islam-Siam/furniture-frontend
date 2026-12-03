import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { toast } from 'sonner';
import { Product } from '../data/gridData';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selected?: boolean;
}

interface CartContextType {
  cart: CartItem[];
  selectedCart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  buyNow: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleItemSelection: (productId: string) => void;
  selectAllItems: (selected: boolean) => void;
  clearCart: () => void;
  clearSelectedItems: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalItems: number;
  selectedItemsCount: number;
  subtotal: number;
  freeDeliveryThreshold: number;
  freeDeliveryProgress: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('grid_cart');
      if (!saved) return [];
      const parsed: CartItem[] = JSON.parse(saved);
      // Ensure all loaded items have selected: true by default
      return parsed.map((item) => ({
        ...item,
        selected: item.selected !== false,
      }));
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('grid_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const addToCart = (product: Product, quantity = 1) => {
    const maxStock = typeof product.stock === 'number' ? product.stock : undefined;
    if (!product.inStock || maxStock === 0) {
      toast.error('This product is currently out of stock.');
      return;
    }

    const existingItem = cart.find((item) => item.product.id === product.id);
    const currentQty = existingItem ? existingItem.quantity : 0;

    if (maxStock !== undefined && currentQty >= maxStock) {
      toast.error(`Maximum available stock (${maxStock}) already in cart.`);
      setIsCartOpen(true);
      return;
    }

    const desiredQty = currentQty + quantity;
    const clampedTotal = maxStock !== undefined ? Math.min(maxStock, desiredQty) : desiredQty;
    if (maxStock !== undefined && desiredQty > maxStock) {
      toast.error(`Only ${maxStock} item(s) available in stock.`);
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, product: { ...item.product, stock: product.stock }, quantity: clampedTotal, selected: true }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `${product.id}-${Date.now()}`,
          product,
          quantity: clampedTotal,
          selected: true,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const buyNow = (product: Product, quantity = 1) => {
    const maxStock = typeof product.stock === 'number' ? product.stock : undefined;
    if (!product.inStock || maxStock === 0) {
      toast.error('This product is currently out of stock.');
      return;
    }

    const clampedQty = maxStock !== undefined ? Math.min(maxStock, quantity) : quantity;
    if (maxStock !== undefined && quantity > maxStock) {
      toast.error(`Only ${maxStock} item(s) available in stock.`);
    }

    setCart((prev) => {
      // Unselect all existing items
      const unselected = prev.map((item) => ({ ...item, selected: false }));
      const existingIndex = unselected.findIndex((item) => item.product.id === product.id);

      if (existingIndex > -1) {
        unselected[existingIndex] = {
          ...unselected[existingIndex],
          product: { ...unselected[existingIndex].product, stock: product.stock },
          quantity: clampedQty,
          selected: true,
        };
        return unselected;
      }

      return [
        ...unselected,
        {
          id: `${product.id}-${Date.now()}`,
          product,
          quantity: clampedQty,
          selected: true,
        },
      ];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const targetItem = cart.find((item) => item.product.id === productId);
    const maxStock = typeof targetItem?.product.stock === 'number' ? targetItem.product.stock : undefined;
    const clampedQty = maxStock !== undefined ? Math.min(maxStock, quantity) : quantity;
    if (maxStock !== undefined && quantity > maxStock) {
      toast.error(`Only ${maxStock} item(s) available in stock.`);
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: clampedQty } : item
      )
    );
  };

  const toggleItemSelection = (productId: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, selected: item.selected === false ? true : false }
          : item
      )
    );
  };

  const selectAllItems = (selected: boolean) => {
    setCart((prev) => prev.map((item) => ({ ...item, selected })));
  };

  const clearCart = () => {
    setCart([]);
  };

  const clearSelectedItems = () => {
    setCart((prev) => prev.filter((item) => item.selected === false));
  };

  // Only selected items participate in checkout and subtotal
  const selectedCart = useMemo(() => {
    return cart.filter((item) => item.selected !== false);
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const selectedItemsCount = selectedCart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = selectedCart.reduce(
    (sum, item) => sum + item.product.priceNumber * item.quantity,
    0
  );

  const freeDeliveryThreshold = 10000;
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  return (
    <CartContext.Provider
      value={{
        cart,
        selectedCart,
        addToCart,
        buyNow,
        removeFromCart,
        updateQuantity,
        toggleItemSelection,
        selectAllItems,
        clearCart,
        clearSelectedItems,
        isCartOpen,
        setIsCartOpen,
        totalItems,
        selectedItemsCount,
        subtotal,
        freeDeliveryThreshold,
        freeDeliveryProgress,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
