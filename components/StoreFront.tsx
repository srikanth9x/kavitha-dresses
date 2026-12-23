"use client";

import { useState } from "react";

import CategoryFilter from "./CategoryFilter";
import CategoryHeading from "./CategoryHeading";

export default function StoreFront() {
    const [activeCategory, setActiveCategory] = useState("all");
    return(
        <main>
            <CategoryFilter 
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />
            <CategoryHeading activeCategory={activeCategory} />
        </main>
    );
}