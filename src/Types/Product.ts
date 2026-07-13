export interface Category {
    categoryId: number;
    name: string;
    description?: string;
}

export type Product = {
    productId: number;
    name: string;
    description: string;
    price: number;
    amount: number;
    imageUrl: string;
    category: Category;
}

export interface ProductContextState {
    products: Product[];
    cartNumber: number;
    search: string;
    addProductToCart: (product: Product) => void;
    removeProductFromCart: (productId: number) => void;
    removeAllProductsFromCart: () => void;
    itemsInCart: (productId: number) => number;
    cartTotal: (products: Product[]) => number;
    updateAmount: (productId: number, n: number) => void;
    itemSearch: (e: string) => void;
}
