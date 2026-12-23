export type Product = {
    id: string;
    name: string;
    description: string;
    price: number; // in rupees, GST-inclusive
    category: string;
    sizes: string[];
    colors: string[];
    image: string;
    inStock: boolean;
};


export const products: Product[] = [
    {
        id: 't1',
        name: 'Cotton Casual Top',
        description: 'Comfortable evryday cotton top.',
        price: 599,
        category: 'tops',
        sizes: ['S', 'M', 'L'],
        colors: ['Black', 'White'],
        image: '/products/tops/coral-red-top.jpg',
        inStock: true,
    },

    {
        id: "l1",
        name: "Classic Leggings",
        description: "Stretchable everyday leggings.",
        price: 399,
        category: "leggings",
        sizes: ["M", "L", "XL"],
        colors: ["Black", "Blue"],
        image: "/products/leggings/classic-leggings.jpg",
        inStock: true,
    },

    {
        id: "c1",
        name: "Printed Chunni",
        description: "Lightweight printed chunni.",
        price: 299,
        category: "chunnis",
        sizes: ["Free Size"],
        colors: ["Pink", "Yellow"],
        image: "/products/chunnis/multicolor-bandhani-chunni.jpg",
        inStock: true,
    },

    {
        id: "t2",
        name: "Floral Top",
        description: "Floral print casual top.",
        price: 699,
        category: "tops",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Pink", "Green"],
        image: "/products/tops/blue-floral-top.jpg",
        inStock: false,
    },
];
