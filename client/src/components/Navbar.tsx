import { Moon, Sun, User } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

function Navbar() {

    const theme = useContext(ThemeContext)

    if(!theme) return null;
    const { themeColor, colorChange} = theme;

    return (
        <nav className="bg-neutral-900 border-b border-neutral-800 px-4 py-3">
            <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white">
                        <User className="w-8 h-8 bg-netural-900" />
                    </div>
                    <button className={'w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white'} onClick={colorChange}>
                        {themeColor === "dark" ? (
                            <Moon className="w-8 h-8 bg-netural-900" />
                        ) : (<Sun className="w-8 h-8 bg-white" />)}
                    </button>
                </div>
        </nav>
    );
}
export default Navbar;