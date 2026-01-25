import React, { createContext, useMemo, useState } from "react";

type Product = {
    id: number,
    title: string,
    price: number,
    stock: number
}

export type CartContextType = {
    cart: Product[],
    addToCart: (item: Omit<Product, "stock">) => void;
    incrementQuantity: (id: number) => void;
    decrementQuantity: (id: number) => void;
    removeProductFromCart: (id: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

export type UserProvideProps = {
    children: React.ReactNode;
}

export const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: UserProvideProps) => {
    const [cart, setCart] = useState<Product[]>(() =>{
        const svaedCart = localStorage.getItem("cart");
        return svaedCart ? JSON.parse(svaedCart) : [];
    });

    const addToCart = (item: Omit<Product, "stock">) => {
        setCart((prev) => {
            const existing = prev.find((p) => p.id === item.id);

            if (existing) {
                return prev.map((p) => p.id === item.id ? { ...p, stock: p.stock + 1 } : p);
            }

            return [...prev, { ...item, stock: 1 }];
        })
    }

    const removeProductFromCart = (id: number) => {
        setCart((prev) => prev.filter((p) => p.id !== id));
    }

    const incrementQuantity = (id: number) => {
        setCart((prev) => prev.map((p) => (p.id === id ? { ...p, stock: p.stock + 1 } : p)));
    }

    const decrementQuantity = (id: number) => {
        setCart((prev) => prev.map((p) => (p.id === id ? { ...p, stock: p.stock - 1 } : p)).filter((p) => p.stock > 0));
    }

    const clearCart = () => setCart([]);

    const totalItems = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.stock, 0);
    }, [cart])

    const totalPrice = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price * item.stock, 0);
    }, [cart])

    return (<CartContext.Provider value={{ cart, addToCart, removeProductFromCart, clearCart, incrementQuantity, decrementQuantity, totalItems, totalPrice }}>
        {children}
    </CartContext.Provider>)
}