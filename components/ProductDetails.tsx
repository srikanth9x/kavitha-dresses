"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import { ShoppingBag, Heart } from "iconoir-react";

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
                                className={`rounded-full border px-4 py-2 text-sm ${selectedColor === color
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
                                className={`rounded-full border px-4 py-3 text-sm ${selectedSize === size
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
                        className="flex item-center justify-center gap-3 w-full rounded-full bg-accent px-6 py-4 font-medium text-background disabled:opacity-50"
                    >
                        <ShoppingBag width={24} height={24} strokeWidth={1.8} />
                        <span className="whitespace-nowrap text-lg">
                            {product.inStock ? "Add to Bag" : "Out of Stock"}
                        </span>

                    </button>

                    <button
                        type="button"
                        className="flex items-center justify-center gap-3 w-full rounded-full border border-foreground px-6 py-4 font-medium text-foreground"
                    >
                        <Heart width={24} height={24} strokeWidth={1.8} />
                        <span className="whitespace-nowrap text-lg">
                            Add to Wishlist
                        </span>

                    </button>
                </div>
            </div>
        </main>
    );
}
