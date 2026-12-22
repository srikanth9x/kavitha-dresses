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
        id: '1',
        name: 'Turtle Neck',
        description: 'A turtle neck t-shirt',
        price: 499,
        category: 'top',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White'],
        image: '/images/turtle-neck.jpg',
        inStock: true,

    },
];