"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

type CartItem = {
    id: string;
    name: string;
    price: number;
    image: string;
    color: string;
    size: string;
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    totalItems: number;
    totalPrice: number;
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string, size: string, color: string) => void;
    updateQuantity: (
        id: string,
        size: string,
        color: string,
        quantity: number
    ) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load saved cart once when the app starts
    useEffect(() => {
        const savedCart = localStorage.getItem("cart");

        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch {
                localStorage.removeItem("cart");
            }
        }

        setIsLoaded(true);
    }, []);

    // Save cart whenever it changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("cart", JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    function addToCart(item: CartItem) {
        setCart((currentCart) => {
            const existingItem = currentCart.find(
                (cartItem) =>
                    cartItem.id === item.id &&
                    cartItem.size === item.size &&
                    cartItem.color === item.color
            );

            if (existingItem) {
                return currentCart.map((cartItem) =>
                    cartItem.id === item.id &&
                        cartItem.size === item.size &&
                        cartItem.color === item.color
                        ? {
                            ...cartItem,
                            quantity: cartItem.quantity + 1,
                        }
                        : cartItem
                );
            }

            return [...currentCart, item];
        });
    }

    function removeFromCart(id: string, size: string, color: string) {
        setCart((currentCart) =>
            currentCart.filter(
                (item) =>
                    !(item.id === id && item.size === size && item.color === color)
            )
        );
    }

    function updateQuantity(
        id: string,
        size: string,
        color: string,
        quantity: number
    ) {
        if (quantity < 1) return;

        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === id && item.size === size && item.color === color
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                totalItems,
                totalPrice,
                addToCart,
                removeFromCart,
                updateQuantity,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}
