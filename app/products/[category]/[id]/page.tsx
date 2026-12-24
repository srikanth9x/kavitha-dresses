import { products } from "@/data/products";
import ProductDetails from "@/components/ProductDetails";

export const instant = false;

type ProductPageProps = {
    params: Promise<{
        category: string;
        id: string;
    }>;
};

export function generateStaticParams() {
    return products.map((product) => ({
        category: product.category,
        id: product.id,
    }));
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { category, id } = await params;

    const product = products.find(
        (product) => product.id === id && product.category === category
    );

    if (!product) {
        return <h1>Product not found</h1>
    }

    return <ProductDetails product={product} />;
}