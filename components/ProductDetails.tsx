"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import { ShoppingBag, Heart } from "iconoir-react";
import { useCart } from "./CartProvider";
import { useWishlist } from "./WishlistProvider";

type ProductDetailsProps = {
    product: Product;
};

export default function ProductDetails({
    product,
}: ProductDetailsProps) {
    const [selectedSize, setSelectedSize] = useState(
        product.sizes[0] ?? ""
    );

    const [selectedColor, setSelectedColor] = useState(
        product.colors[0] ?? ""
    );

    const { addToCart } = useCart();

    const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

    const wishlisted = isWishlisted(product.id);

    function toggleWishlist() {
        if (wishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist({
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                image: product.image,
                category: product.category,
            });
        }
    }

    return (
        <main className="grid md:mx-auto max-w-7xl grid-cols-1 gap-8 px-4 py-8 md:grid-cols-2 md:gap-12 md:px-8">

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface border border-surface">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                />
            </div>

            <div className="flex flex-col gap-6 md:py-6">

                <div className="space-y-3">
                    <h1 className="text-3xl font-semibold text-foreground">
                        {product.name}
                    </h1>

                    <p className="text-muted">
                        {product.description}
                    </p>

                    <p className="text-2xl font-medium text-foreground">
                        ₹{product.price}
                    </p>
                </div>

                <div className="space-y-3">
                    <h2 className="font-medium">Select Color</h2>

                    <div className="flex flex-wrap gap-3">
                        {product.colors.map((color) => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => setSelectedColor(color)}
                                className={`rounded-full border px-4 py-2 text-sm cursor-pointer ${selectedColor === color
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-surface text-foreground"
                                    }`}
                            >
                                {color}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <h2 className="font-medium">Select Size</h2>

                    <div className="flex flex-wrap gap-3">
                        {product.sizes.map((size) => (
                            <button
                                key={size}
                                type="button"
                                onClick={() => setSelectedSize(size)}
                                className={`rounded-full border px-4 py-3 text-sm cursor-pointer ${selectedSize === size
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-surface text-foreground"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <button
                        type="button"
                        disabled={!product.inStock}
                        className="flex item-center justify-center gap-3 w-full rounded-full bg-accent border-accent px-6 py-4 font-medium text-background disabled:opacity-50 transition-all duration-200 active:scale-95 cursor-pointer"
                        onClick={() =>
                            addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                                color: selectedColor,
                                size: selectedSize,
                                quantity: 1,
                            })
                        }
                    >
                        <ShoppingBag width={24} height={24} strokeWidth={1.8} />
                        <span className="whitespace-nowrap text-lg">
                            {product.inStock ? "Add to Bag" : "Out of Stock"}
                        </span>

                    </button>

                    <button
                        type="button"
                        onClick={toggleWishlist}
                        className={`flex items-center justify-center gap-3 w-full rounded-full border px-6 py-4 font-medium transition-all duration-200 active:scale-95 cursor-pointer 
                            ${wishlisted
                                ? "border-muted bg-muted text-background"
                                : "border-foreground text-foreground"
                            }`}
                    >
                        <Heart width={24} height={24} strokeWidth={1.8} />
                        <span className="whitespace-nowrap text-lg">
                            {wishlisted ? "Added to Wishlist" : "Add to Wishlist"}
                        </span>

                    </button>
                </div>
            </div>
        </main>
    );
}
