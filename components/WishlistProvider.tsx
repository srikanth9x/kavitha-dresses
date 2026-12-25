"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

type WishlistItem = {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

type WishlistContextType = {
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: string) => void;
    isWishlisted: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({
    children
}: {
    children: React.ReactNode
}) {
    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const savedWishlist = localStorage.getItem("wishlist");

        if (savedWishlist) {
            try {
                setWishlist(JSON.parse(savedWishlist));
            } catch {
                localStorage.removeItem("wishlist");
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
        }
    }, [wishlist, isLoaded]);

    function addToWishlist(item: WishlistItem) {
        setWishlist((currentWishlist) => {
            const existingItem = currentWishlist.some(
                (product) => product.id === item.id
            );

            if (existingItem) return currentWishlist;

            return [...currentWishlist, item];
        });
    }

    function removeFromWishlist(id: string) {
        setWishlist((currentWishlist) =>
            currentWishlist.filter((item) => item.id !== id)
        );
    }

    function isWishlisted(id: string) {
        return wishlist.some((item) => item.id === id);
    }

    return (
        <WishlistContext.Provider value={{
            wishlist,
            addToWishlist,
            removeFromWishlist,
            isWishlisted
        }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist(){
    const context = useContext(WishlistContext);

    if(!context) {
        throw new Error("useWishlist must be used inside WishlistProvider");
    }

    return context;
}