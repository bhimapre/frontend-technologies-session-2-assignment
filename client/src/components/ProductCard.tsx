import { ShoppingCart } from "lucide-react";
import useFetchData from "../hooks/useFetchData";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import { CategoryContext } from "../contexts/CategoryContext";
import useFetchCategoryByName from "../hooks/useFetchCategoryByName";
import CommonLoading from "./CommonLoading";
import { CartContext } from "../contexts/CartContext";

function ProductCard() {

    const theme = useContext(ThemeContext);
    if(!theme) return null;

    const { themeColor } = theme;

    const cartData = useContext(CartContext);
    if(!cartData) return null;

    const { addToCart } = cartData;

    const categoryData = useContext(CategoryContext);
        if(!categoryData) return null;
        
        const{ selectedCategory} = categoryData;

        const { category: categoryProducts } = useFetchCategoryByName({name: selectedCategory});

        const allCategory = useFetchData();
        const filtered = useFetchCategoryByName({name: selectedCategory})

        const products = selectedCategory ? filtered.category : allCategory.products;
        const loading = selectedCategory ? filtered.loading : allCategory.loading;
        const finalProducts = selectedCategory ? categoryProducts : products;

    if (loading) {
        return <CommonLoading />
    }

    if (products.length === 0) {
        return <h2>No product Found</h2>
    }

    return (
        <>
            <div className="p-4">
                <div className="grid grid-cols-1 sm:grid-col-2 lg:grid-cols-3 gap-5">
                    {finalProducts.map((pro) => (
                        <div key={pro.id} className="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-lg shadow-xs">
                            <div>
                                <a href="#">
                                    <h5 className={`${themeColor === "light" ? 'text-neutral-900' : 'text-red-500'}`}>{pro.title}</h5>
                                </a>
                                <h5 className="text-xl text-heading">{pro.category}</h5>
                                <div className="flex items-center justify-between mt-6">
                                    <span className="text-3xl font-bold text-heading">{pro.price} $</span>
                                    <button 
                                    onClick={() => {
                                        if(!pro.id) return null;
                                        addToCart({ id: pro.id, title: pro.title, price: pro.price})}}
                                    type="button" 
                                    className="text-white bg-blue-800 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-base text-sm px-4 py-2 text-center">
                                        <ShoppingCart className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default ProductCard;