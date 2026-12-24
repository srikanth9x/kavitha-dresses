import { categories } from "@/data/categories";

type CategoryHeadingProps = {
    activeCategory: string;
};

export default function CategoryHeading({
    activeCategory,
}: CategoryHeadingProps) {

    const headings = 
        activeCategory === "all"
            ? categories.filter((category) => category.id !== "all")
            : categories.filter((category) => category.id === activeCategory);

    return (
        <section className="px-4 py-6">
            {headings.map((category) => (
                <h2 
                    key={category.id} 
                    className="text-3xl font-semibold text-foreground">
                        {category.name}
                </h2>
            ))}
        </section>
    );
}