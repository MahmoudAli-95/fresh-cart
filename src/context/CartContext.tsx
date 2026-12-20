"use client"
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

interface IcartProvider {
  cartId: string;
  numOfCartItems: number;
  updateNumOfCartItems: (count: number) => void;
  updateCartId: (cartId: string) => void;
}
const cartContext = createContext<IcartProvider | null>(null);

interface CartproviderProps {
  children: ReactNode;
}

export default function CartProvider({ children }: CartproviderProps) {
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cartId, setCartId] = useState("");

  const updateNumOfCartItems = useCallback((count: number) => {
    setNumOfCartItems(count);
  }, []);

  const updateCartId = useCallback((cartId: string) => {
    setCartId(cartId);
  }, []);

  return (
    <cartContext.Provider
      value={{ numOfCartItems, updateNumOfCartItems, updateCartId, cartId }}
    >
      {children}
    </cartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(cartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
