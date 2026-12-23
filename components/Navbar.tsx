import Link from "next/link";
import { Heart, ShoppingBag, ProfileCircle } from "iconoir-react";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 border-b border-surface bg-background">
            <nav className="flex justify-between items-center h-16 mx-auto max-w-6xl px-4">

                <Link href="/" className="text-2xl font-bold tracking-wide">
                    Kavitha Dresses
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/wishlist" aria-label="Wishlist">
                        <Heart />
                    </Link>
                    <Link href="/bag" aria-label="Bag">
                        <ShoppingBag />
                    </Link>
                    <Link href="/profile" aria-label="Profile">
                        <ProfileCircle />
                    </Link>
                </div>

            </nav>
        </header>
    );
}