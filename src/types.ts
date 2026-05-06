export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: CategoryType;
    image: string;
    rating: number;
    reviews: number;
    isFeatured?: boolean;
}

export type CategoryType = 'Food' | 'Drinks' | 'Crafts' | 'Travel' | 'Clothing';

export interface Category {
    id: CategoryType;
    name: string;
    icon: string;
}

export interface CartItem extends Product {
    quantity: number;
}
