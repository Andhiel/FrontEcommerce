import { createContext, useState, type ReactNode, type FC } from "react";
import type { Product, ProductContextState } from "../Types/Product";

interface ProviderProps {
    children: ReactNode;
}

export const Context = createContext<ProductContextState | null>(null);

export const ProductProvider: FC<ProviderProps> = ({ children }) => {
    // Estado para almacenar los productos del carrito
    const [products, setProducts] = useState<Product[]>([]);
    // Estado para almacenar el numero de elementos en el carrito
    const [cartNumber, setCartNumber] = useState<number>(0);
    // Estado para almacenar el termino de busqueda
    const [search, setSearch] = useState<string>("");

    // Agregar un producto al carrito
    const addProductToCart = (product: Product) => {
        let addProduct: boolean = true;
        const updated = products.map((p) => {
            if (p.productId === product.productId) {
                addProduct = false;
                return { ...p, amount: p.amount + 1 };
            }
            return p;
        });

        if (addProduct) {
            setProducts([...products, { ...product, amount: 1 }]);
        } else {
            setProducts(updated);
        }
        setCartNumber(cartNumber + 1);
    };

    // Eliminar un producto del carrito
    const removeProductFromCart = (productId: number) => {
        const removed = products.find((product) => product.productId === productId);
        setProducts(products.filter((product: Product) => product.productId !== productId));
        if (removed) {
            setCartNumber(Math.max(0, cartNumber - removed.amount));
        }
    };

    // Vaciar el carrito por completo
    const removeAllProductsFromCart = () => {
        setProducts([]);
        setCartNumber(0);
    };

    // Cantidad de un producto especifico dentro del carrito
    const itemsInCart = (productId: number): number => {
        const found = products.find((product) => product.productId === productId);
        return found ? found.amount : 0;
    };

    // Calcular el total del carrito
    const cartTotal = (products: Product[]): number => {
        return products.reduce((total, product) => total + product.price * product.amount, 0);
    };

    // Actualizar la cantidad de un producto en el carrito
    const updateAmount = (productId: number, n: number) => {
        if (n <= 0) {
            removeProductFromCart(productId);
            return;
        }
        const found = products.find((product) => product.productId === productId);
        const diff = found ? n - found.amount : 0;
        setProducts(
            products.map((product) =>
                product.productId === productId ? { ...product, amount: n } : product
            )
        );
        setCartNumber(cartNumber + diff);
    };

    // Buscar productos por nombre
    const itemSearch = (e: string) => {
        setSearch(e);
    };

    return (
        <Context.Provider
            value={{
                products,
                cartNumber,
                search,
                addProductToCart,
                removeProductFromCart,
                removeAllProductsFromCart,
                itemsInCart,
                cartTotal,
                updateAmount,
                itemSearch,
            }}
        >
            {children}
        </Context.Provider>
    );
};
