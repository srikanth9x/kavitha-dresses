import { categories } from "@/data/categories";

type CategoryFilterProps = {
    activeCategory: string;
    onCategoryChange: (categoryId: string) => void;
}

export default function CategoryFilter({
    activeCategory,
    onCategoryChange,
}: CategoryFilterProps) {
    return (
        <section className="w-full px-4 py-2 border-b border-surface">
            <div className="flex w-full min-w-0 [justify-content:safe_center] gap-2 overflow-x-auto whitespace-nowrap py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => onCategoryChange(category.id)}
                        className={`shrink-0 rounded-full border px-5 py-2 text-sm font-medium cursor-pointer transition-all duration-200 active:scale-95 
                            ${activeCategory === category.id
                                ? "border-foreground bg-foreground text-background"
                                : "border-surface bg-background text-foreground hover:bg-surface hover:border-foreground"
                            }`}>
                        {category.name}
                    </button>
                ))}
            </div>
        </section>
    );
}