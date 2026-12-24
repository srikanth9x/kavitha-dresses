import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/products/${product.category}/${product.id}`}>
        <article className="flex flex-col gap-2 border border-surface rounded-xl">
            <div className="relative aspect-square w-full overflow-hidden rounded-t-xl bg-surface">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover border-b border-surface"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
            </div>

            <div className="flex flex-col gap-1 p-2">
                <h3 className="font-medium text-foreground">
                    {product.name}
                </h3>
                <p className="text-sm text-muted">
                    ₹{product.price}
                </p>
            </div>
        </article>
        </Link>
    );
}