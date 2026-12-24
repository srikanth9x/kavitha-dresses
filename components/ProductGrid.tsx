import { categories } from "@/data/categories";
import { products } from "@/data/products";
import CategoryHeading from "./CategoryHeading";
import ProductCard from "./ProductCard";

type ProductGridProps = {
    activeCategory: string;
};

export default function ProductGrid({ activeCategory }: ProductGridProps) {
    const visibleCategories =
        activeCategory === "all"
            ? categories.slice(1)
            : categories.filter(category => category.id === activeCategory);

    return (
        <div className="space-y-8 px-4">
            {visibleCategories.map((category) => {
                const categoryProducts = products.filter((product) => product.category === category.id);

                if (categoryProducts.length === 0) return null;

                return (
                    <section key={category.id}>
                        <CategoryHeading activeCategory={category.id} />
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {categoryProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}