"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

interface WishlistProviderValue {
  numOfWishlistItems: number;
  updateNumOfWishlistItems: (count: number) => void;
  incrementNumOfWishlistItems: () => void;
  decrementNumOfWishlistItems: () => void;
}

const WishlistContext = createContext<WishlistProviderValue | null>(null);

interface WishlistProviderProps {
  children: ReactNode;
}

export default function WishlistProvider({ children }: WishlistProviderProps) {
  const [numOfWishlistItems, setNumOfWishlistItems] = useState(0);

  const updateNumOfWishlistItems = useCallback((count: number) => {
    setNumOfWishlistItems(Math.max(0, count));
  }, []);

  const incrementNumOfWishlistItems = useCallback(() => {
    setNumOfWishlistItems((count) => count + 1);
  }, []);

  const decrementNumOfWishlistItems = useCallback(() => {
    setNumOfWishlistItems((count) => Math.max(0, count - 1));
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        numOfWishlistItems,
        updateNumOfWishlistItems,
        incrementNumOfWishlistItems,
        decrementNumOfWishlistItems,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }

  return context;
}
