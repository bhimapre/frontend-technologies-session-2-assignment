import React, { createContext, useState } from "react";

type Product = {
    id: number,
    title: string,
    price: number,
    category: string
}

export type CartContextType = {
    cart: Product[],
    addToCart: () => void;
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
