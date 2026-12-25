"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

type BagItem = {
    id: string;
    name: string;
    price: number;
    image: string;
    color: string;
    size: string;
    quantity: number;
};

type BagContextType = {
    bag: BagItem[];
    totalItems: number;
    totalPrice: number;
    addToBag: (item: BagItem) => void;
    removeFromBag: (id: string, size: string, color: string) => void;
    updateQuantity: (
        id: string,
        size: string,
        color: string,
        quantity: number
    ) => void;
};

const BagContext = createContext<BagContextType | null>(null);

export function BagProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [bag, setBag] = useState<BagItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load saved bag once when the app starts
    useEffect(() => {
        const savedBag = localStorage.getItem("bag");

        if (savedBag) {
            try {
                setBag(JSON.parse(savedBag));
            } catch {
                localStorage.removeItem("bag");
            }
        }

        setIsLoaded(true);
    }, []);

    // Save bag whenever it changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("bag", JSON.stringify(bag));
        }
    }, [bag, isLoaded]);

    function addToBag(item: BagItem) {
        setBag((currentBag) => {
            const existingItem = currentBag.find(
                (bagItem) =>
                    bagItem.id === item.id &&
                    bagItem.size === item.size &&
                    bagItem.color === item.color
            );

            if (existingItem) {
                return currentBag.map((bagItem) =>
                    bagItem.id === item.id &&
                        bagItem.size === item.size &&
                        bagItem.color === item.color
                        ? {
                            ...bagItem,
                            quantity: bagItem.quantity + 1,
                        }
                        : bagItem
                );
            }

            return [...currentBag, item];
        });
    }

    function removeFromBag(id: string, size: string, color: string) {
        setBag((currentBag) =>
            currentBag.filter(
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

        setBag((currentBag) =>
            currentBag.map((item) =>
                item.id === id && item.size === size && item.color === color
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    const totalItems = bag.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = bag.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <BagContext.Provider
            value={{
                bag,
                totalItems,
                totalPrice,
                addToBag,
                removeFromBag,
                updateQuantity,
            }}
        >
            {children}
        </BagContext.Provider>
    );
}

export function useBag() {
    const context = useContext(BagContext);

    if (!context) {
        throw new Error("useBag must be used inside BagProvider");
    }

    return context;
}
