import { Product, Category, CategoryType } from './types';

export const CATEGORIES: Category[] = [
    { id: 'Food', name: 'Gourmet Food', icon: 'Utensils' },
    { id: 'Drinks', name: 'Wines & Spirits', icon: 'Wine' },
    { id: 'Crafts', name: 'Handmade Crafts', icon: 'Hammer' },
    { id: 'Clothing', name: 'Local Apparel', icon: 'Shirt' },
    { id: 'Travel', name: 'Travel Essentials', icon: 'Map' },
];

export const PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Extra Virgin Olive Oil (Sitio)',
        description: 'First cold pressed olive oil from the sun-drenched groves of Sitia, Crete.',
        price: 18.50,
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbadcbaf?auto=format&fit=crop&q=80&w=800',
        rating: 4.9,
        reviews: 124,
        isFeatured: true
    },
    {
        id: '2',
        name: 'Thyme Honey from Psiloritis',
        description: 'Aromatic honey collected from the slopes of Mount Psiloritis.',
        price: 12.00,
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800',
        rating: 4.8,
        reviews: 89,
        isFeatured: true
    },
    {
        id: '3',
        name: 'Cretan Tsikoudia (Raki)',
        description: 'Traditional distilled spirit made from grape pomace. Pure and strong.',
        price: 15.00,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1569058242253-92a9c71f9867?auto=format&fit=crop&q=80&w=800',
        rating: 4.7,
        reviews: 45
    },
    {
        id: '4',
        name: 'Handmade Leather Sandals',
        description: 'Authentic Cretan leather sandals, crafted by local artisans in Chania.',
        price: 45.00,
        category: 'Crafts',
        image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=800',
        rating: 4.9,
        reviews: 210,
        isFeatured: true
    },
    {
        id: '5',
        name: 'Vidiano Dry White Wine',
        description: 'Indigenous Cretan grape variety with aromas of white flowers and stone fruits.',
        price: 22.00,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
        rating: 4.6,
        reviews: 32
    },
    {
        id: '6',
        name: 'Handwoven Cretan Rug',
        description: 'Traditional colorful rug handwoven on a loom. Unique patterns.',
        price: 120.00,
        category: 'Crafts',
        image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800',
        rating: 5.0,
        reviews: 12
    }
];
