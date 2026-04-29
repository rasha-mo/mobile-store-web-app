export interface IProduct {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    description: string;
    rating: number;
    reviews: number;
    inStock: boolean;
}

export const PRODUCTS: IProduct[] = [
    {
        id: '1',
        name: 'iPhone 14 Pro',
        price: 999,
        image: '📱',
        category: 'Phone',
        description: 'Latest iPhone with advanced camera and processor',
        rating: 4.8,
        reviews: 245,
        inStock: true,
    },
    {
        id: '2',
        name: 'MacBook Air',
        price: 1299,
        image: '💻',
        category: 'Laptop',
        description: 'Ultra-thin and powerful laptop for professionals',
        rating: 4.9,
        reviews: 312,
        inStock: true,
    },
    {
        id: '3',
        name: 'AirPods Pro',
        price: 249,
        image: '🎧',
        category: 'Accessories',
        description: 'Premium wireless earbuds with noise cancellation',
        rating: 4.7,
        reviews: 425,
        inStock: true,
    },
    {
        id: '4',
        name: 'iPad Pro',
        price: 1099,
        image: '⌨️',
        category: 'Tablet',
        description: 'Powerful tablet for creators and professionals',
        rating: 4.8,
        reviews: 189,
        inStock: true,
    },
    {
        id: '5',
        name: 'Apple Watch',
        price: 399,
        image: '⌚',
        category: 'Wearable',
        description: 'Advanced smartwatch with health tracking',
        rating: 4.6,
        reviews: 367,
        inStock: true,
    },
    {
        id: '6',
        name: 'Magic Keyboard',
        price: 299,
        image: '⌨️',
        category: 'Accessories',
        description: 'Wireless keyboard with advanced features',
        rating: 4.5,
        reviews: 156,
        inStock: true,
    },
    {
        id: '7',
        name: 'HomePod Mini',
        price: 99,
        image: '🔊',
        category: 'Audio',
        description: 'Compact smart speaker with amazing sound',
        rating: 4.4,
        reviews: 203,
        inStock: true,
    },
    {
        id: '8',
        name: 'USB-C Cable',
        price: 29,
        image: '🔌',
        category: 'Accessories',
        description: 'High-quality USB-C charging cable',
        rating: 4.3,
        reviews: 512,
        inStock: true,
    },
];
