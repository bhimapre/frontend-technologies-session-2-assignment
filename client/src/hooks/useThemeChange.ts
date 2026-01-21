import { useState } from "react";

function useThemeChange() {

    const [themeColor, setThemeColor] = useState("dark");

    const colorChange = () => {
        if (themeColor !== "light") {
            setThemeColor("light");
        }
        else {
            setThemeColor("dark")
        }
    }

    return ({ themeColor, colorChange, setThemeColor })
}

export default useThemeChange;
