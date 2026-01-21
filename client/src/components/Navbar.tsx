import { Moon, Sun, User } from "lucide-react";
import useThemeChange from "../hooks/useThemeChange";

function Navbar() {

    const { themeColor, colorChange } = useThemeChange();

    return (
        <nav className="bg-neutral-900 border-b border-neutral-800 px-4 py-3">
            <div className="max-w-7xl mx-auto flex justify-center">
                <div className="flex item-center">
                    <div className="w-12 h-12 rounded-lg overflow-hidden mr-4 flex items-center justify-center bg-white">
                        <User className="w-8 h-8 bg-netural-900" />
                    </div>
                    <button className={'w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-white'} onClick={colorChange}>
                        {themeColor === "dark" ? (
                            <Moon className="w-8 h-8 bg-netural-900" />
                        ) : (<Sun className="w-8 h-8 bg-white" />)}
                    </button>
                </div>
            </div>
        </nav>
    );
}
export default Navbar;