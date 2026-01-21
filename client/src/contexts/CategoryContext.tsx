import React, { createContext, useState } from "react";

export type CategoryContextType = {
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
}

export type UserProvideProps = {
    children: React.ReactNode
}

export const CategoryContext = createContext<CategoryContextType | null>(null);

export const CategoryProvider = ({children}: UserProvideProps) =>{
    const [selectedCategory, setSelectedCategory] = useState("");

    return(
        <CategoryContext.Provider value={{selectedCategory, setSelectedCategory}}>
            {children}
        </CategoryContext.Provider> 
    )
}