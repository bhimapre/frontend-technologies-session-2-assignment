import useFetChcategory from "../hooks/useFetchCategory";

function FilterCategory() {

    const { categories } = useFetChcategory();

    return (
        <select
            className="bg-white border border-white rounded px-2 py-2 text-sm">
            <option value="">All Categories</option>
            {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
    )
}

export default FilterCategory;