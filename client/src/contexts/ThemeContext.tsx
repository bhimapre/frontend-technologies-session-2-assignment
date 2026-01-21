import React, { createContext, useState } from "react";

type ThemeType = "light" | "dark"

export type ThemeContextType = {
    themeColor: ThemeType;
    colorChange: () => void;
}

export type UserProvideProps = {
    children: React.ReactNode
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({children}: UserProvideProps) =>{
    const [themeColor, setThemeColor] = useState<ThemeType>("dark");

    const colorChange = () => {
        setThemeColor((prev) => (prev === "dark" ? "light" : "dark"));
    }

    return(
        <ThemeContext.Provider value={{themeColor, colorChange}}>
            {children}
        </ThemeContext.Provider> 
    )
}