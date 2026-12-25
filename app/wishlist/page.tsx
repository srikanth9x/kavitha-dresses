"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowLeft, Trash } from "iconoir-react";
import { useWishlist } from "@/components/WishlistProvider";

export default function WishlistPage() {
    const { wishlist, removeFromWishlist } = useWishlist();

    const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

    if (wishlist.length === 0) {
        return (
            <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-24 text-center">
                <div className="mb-6 rounded-full bg-surface/60 p-6">
                    <Heart width={32} height={32} strokeWidth={1.5} />
                </div>

                <h1 className="text-2xl font-semibold text-foreground">
                    Your wishlist is empty
                </h1>

                <p className="mt-2 max-w-sm text-sm text-muted">
                    save the products you love and find them here.
                </p>

                <Link
                    href="/"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 font-medium text-white transition-all hover:opacity-90 active:scale-95"
                >
                    <ArrowLeft width={18} />
                    Explore Products
                </Link>
            </main>
        );
    }

    return (
        <main className="flex-1 bg-background px-4 py-8 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <div className="md:border-b border-surface pb-4 sm:mb-10">
                    <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Your Wishlist
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {wishlist.map((item) => (
                        <div key={item.id} className="flex flex-col gap-2">

                            <Link href={`/products/${item.category}/${item.id}`}>
                                <article className="flex flex-col gap-2 border border-surface rounded-xl">
                                    <div className="relative aspect-square w-full overflow-hidden rounded-t-xl bg-surface border-b border-surface">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            height={500}
                                            width={500}
                                            className="object-cover border-b border-surface"
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1 p-2">
                                        <h3 className="font-medium text-foreground">
                                            {item.name}
                                        </h3>
                                        <p className="text-sm text-muted">
                                            {formatPrice(item.price)}
                                        </p>
                                    </div>
                                </article>
                            </Link>
                            <div className="flex flex-col gap-2">
                                <button
                                    type="button"
                                    onClick={() => removeFromWishlist(item.id)}
                                    className="flex items-center justify-center gap-3 w-full rounded-full border border-surface px-3 py-2 font-medium text-sm text-foreground cursor-pointer transition-colors hover:border-accent hover:text-accent active:scale-95"
                                >
                                    <Trash width={16} height={16} strokeWidth={1.8} />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}