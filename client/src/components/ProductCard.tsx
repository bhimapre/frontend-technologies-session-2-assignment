import { ShoppingCart } from "lucide-react";
import useThemeChange from "../hooks/useThemeChange";
import useFetchData from "../hooks/useFetchData";

function ProductCard() {

    const { themeColor } = useThemeChange();
    const { products, loading } = useFetchData();

    if (loading) {
        return <h2>Loading...</h2>
    }

    return (
        <>
            {products.map((pro) => (
                <div key={pro.id} className="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
                    <div>
                        <a href="#">
                            <h5 className={`${themeColor === "light" ? 'text-neutral-900' : 'text-white'}text-xl text-heading font-semibold`}>{pro.title}</h5>
                        </a>
                        <h5 className="text-xl text-heading">{pro.category}</h5>
                        <div className="flex items-center justify-between mt-6">
                            <span className="text-3xl font-bold text-heading">{pro.price}</span>
                            <button type="button" className="text-white bg-blue-800 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-base text-sm px-4 py-2 text-center">
                                <ShoppingCart className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </>
    )
}

export default ProductCard;