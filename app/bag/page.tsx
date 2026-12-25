"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, Trash, ShoppingBag } from "iconoir-react";
import { useCart } from "@/components/CartProvider";

export default function BagPage() {
    const {
        cart,
        totalItems,
        totalPrice,
        removeFromCart,
        updateQuantity,
    } = useCart();

    const formatPrice = (price: number) =>
        `₹${price.toLocaleString("en-IN")}`;

    if (cart.length === 0) {
        return (
            <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-24 text-center">
                <div className="mb-6 rounded-full bg-surface/60 p-6">
                    <ShoppingBag width={32} height={32} strokeWidth={1.5} />
                </div>

                <h1 className="text-2xl font-semibold text-foreground">
                    Your bag is empty
                </h1>

                <p className="mt-2 max-w-sm text-sm text-muted">
                    Looks like you haven't found your next favourite piece yet.
                </p>

                <Link
                    href="/"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 font-medium text-white transition-all hover:opacity-90 active:scale-95"
                >
                    <ArrowLeft width={18} />
                    Continue Shopping
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen flex-1 bg-background px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-7xl">

                <div className="md:border-b border-surface pb-4 sm:mb-10">
                   

                    <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                       Your Shopping Bag
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        {totalItems} {totalItems === 1 ? "item" : "items"} in your bag
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-14">

                    <section className="min-w-0">

                        <div className="mb-3 hidden grid-cols-[minmax(0,1fr)_140px_120px] items-center gap-6 border-b border-surface px-2 pb-4 text-xs font-medium uppercase tracking-wider text-muted sm:grid">
                            <span>Product</span>
                            <span className="text-center">Quantity</span>
                            <span className="text-right">Subtotal</span>
                        </div>

                        <div className="divide-y divide-surface">
                            {cart.map((item) => (
                                <article
                                    key={`${item.id}-${item.size}-${item.color}`}
                                    className="grid grid-cols-1 gap-5 py-6 sm:grid-cols-[minmax(0,1fr)_140px_120px] sm:items-center sm:gap-6 sm:px-2"
                                >

                                    <div className="flex min-w-0 gap-4 sm:gap-5">
                                        <Link
                                            href={`/products/${item.id.startsWith("t") ? "tops" : item.id.startsWith("l") ? "leggings" : item.id.startsWith("c") ? "chunnis" : ""}/${item.id}`}
                                            className="relative aspect-square shrink-0 overflow-hidden rounded-lg border border-surface bg-surface sm:h-36 sm:w-28"
                                        >
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                sizes="112px"
                                                className="object-cover transition-transform duration-500 hover:scale-105"
                                            />
                                        </Link>

                                        <div className="flex min-w-0 flex-col items-start">
                                            <h2 className="text-xl font-medium leading-snug text-foreground">
                                                {item.name}
                                            </h2>

                                            <p className="mt-2 text-md text-muted">
                                                {formatPrice(item.price)}
                                            </p>

                                            {/* Selected variants */}
                                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                                <span className="rounded-full border border-surface px-3 py-1 text-sm text-foreground">
                                                    {item.size}
                                                </span>

                                                <span className="rounded-full border border-surface px-3 py-1 text-sm text-foreground">
                                                    {item.color}
                                                </span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeFromCart(
                                                        item.id,
                                                        item.size,
                                                        item.color
                                                    )
                                                }
                                                className="mt-3 inline-flex items-center gap-1.5 text-md text-muted border border-surface px-3 py-1 rounded-full cursor-pointer transition-colors hover:text-accent hover:border-accent"
                                            >
                                                <Trash width={16} height={16} />
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    {/* Quantity */}
                                    <div className="flex justify-between lg:justify-center items-center gap-2 sm:items-center">
                                        <span className="text-sm font-medium uppercase tracking-wider text-muted sm:hidden">
                                            Quantity
                                        </span>

                                        <div className="flex items-center rounded-full border border-surface">
                                            <button
                                                type="button"
                                                aria-label="Decrease quantity"
                                                disabled={item.quantity <= 1}
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.size,
                                                        item.color,
                                                        item.quantity - 1
                                                    )
                                                }
                                                className="rounded-l-full p-2.5 cursor-pointer transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                                            >
                                                <Minus width={20} height={20} />
                                            </button>

                                            <span className="min-w-9 text-center text-md font-medium tabular-nums">
                                                {item.quantity}
                                            </span>

                                            <button
                                                type="button"
                                                aria-label="Increase quantity"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.size,
                                                        item.color,
                                                        item.quantity + 1
                                                    )
                                                }
                                                className="rounded-r-full p-2.5 cursor-pointer transition-colors hover:bg-surface"
                                            >
                                                <Plus width={20} height={20} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Subtotal */}
                                    <div className="flex items-center justify-between pt-2 sm:block sm:border-0 sm:pt-0 sm:text-right">
                                        <span className="text-sm font-medium uppercase tracking-wider text-muted sm:hidden">
                                            Subtotal
                                        </span>

                                        <span className="text-md font-semibold tabular-nums text-foreground">
                                            {formatPrice(item.price * item.quantity)}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <Link
                            href="/"
                            className="mt-7 inline-flex items-center gap-2 border border-surface rounded-full px-3 py-1 text-md font-medium text-muted transition-colors hover:text-accent hover:border-accent"
                        >
                            <ArrowLeft width={20} height={20} />
                            Continue Shopping
                        </Link>
                    </section>

                    {/* Order summary */}
                    <aside className="h-fit rounded-xl border border-surface bg-surface/20 p-6 lg:sticky lg:top-24">
                        <h2 className="text-lg font-semibold text-foreground">
                            Order Summary
                        </h2>

                        <div className="mt-6 space-y-4 border-b border-surface pb-6">
                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-muted">
                                    Subtotal ({totalItems} items)
                                </span>

                                <span className="font-medium tabular-nums text-foreground">
                                    {formatPrice(totalPrice)}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-muted">
                                    Shipping
                                </span>

                                <span className="text-right text-xs text-muted">
                                    Calculated at checkout
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-between gap-4 py-6 text-base font-semibold">
                            <span>Estimated Total</span>
                            <span className="tabular-nums">
                                {formatPrice(totalPrice)}
                            </span>
                        </div>

                        <button
                            type="button"
                            disabled
                            className="w-full cursor-not-allowed rounded-full bg-accent px-6 py-4 text-sm font-semibold text-white opacity-70"
                        >
                            Checkout — Coming Soon
                        </button>

                        <p className="mt-4 text-center text-xs leading-relaxed text-muted">
                            Shipping charges will be calculated at checkout.
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    );
}