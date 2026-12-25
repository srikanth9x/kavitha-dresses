"use client";

import Link from "next/link";
import { Heart, ShoppingBag, ProfileCircle } from "iconoir-react";
import { useCart } from "./CartProvider";
import { useWishlist } from "./WishlistProvider";

export default function Navbar() {
    const { totalItems } = useCart();
    const { wishlist } = useWishlist();
    return (
        <header className="sticky top-0 z-40 border-b border-surface bg-background">
            <nav className="flex justify-between items-center h-16 mx-auto max-w-6xl px-4">

                <Link href="/" className="text-2xl font-bold tracking-wide">
                    Kavitha Dresses
                </Link>

                <div className="flex items-center gap-6">
                    <Link href="/wishlist" aria-label="Wishlist" className="relative">
                        <Heart />
                        {wishlist.length > 0 && (
                            <span className="absolute -right-4 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs text-background">
                                {wishlist.length > 9 ? "9+" : wishlist.length}
                            </span>
                        )}
                    </Link>
                    <Link href="/bag" aria-label="Bag" className="relative">
                        <ShoppingBag />
                        {totalItems > 0 && (
                            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs text-background">
                                {totalItems > 9 ? "9+" : totalItems}
                            </span>
                        )}
                    </Link>
                    <Link href="/profile" aria-label="Profile">
                        <ProfileCircle />
                    </Link>
                </div>

            </nav>
        </header>
    );
}