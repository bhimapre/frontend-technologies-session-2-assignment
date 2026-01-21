import { useContext } from "react";
import useFetChcategory from "../hooks/useFetchCategory";
import { CategoryContext } from "../contexts/CategoryContext";
import CommonLoading from "./CommonLoading";

function FilterCategory() {

    const { categories, loading } = useFetChcategory();

    const categoryData = useContext(CategoryContext);
    if(!categoryData) return null;

    if(loading) {
        return<CommonLoading />
    }
    
    const{ selectedCategory, setSelectedCategory} = categoryData;

    return (
        <select
            className="bg-white border border-white rounded px-2 py-2 text-sm" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
    )
}

export default FilterCategory;