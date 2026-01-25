import { Bell, Moon, Sun, User } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../contexts/CartContext";

function Navbar() {

    const theme = useContext(ThemeContext);
    const navigate = useNavigate();

    if(!theme) return null;
    const { themeColor, colorChange} = theme;

    const cartData = useContext(CartContext);
    if(!cartData) return null;

    const { totalItems } = cartData;

    return (
        <nav className="bg-neutral-900 border-b border-neutral-800 px-4 py-3">
            <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white">
                        <User className="w-8 h-8 bg-netural-900" />
                    </div>
                    <button
                    onClick={() => navigate("/cart")}
                     className="relative w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white">
                        <Bell className="w-8 h-8 bg-netural-900" />
                        <span className="absolute-top-1-right-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{totalItems}</span>
                    </button>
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