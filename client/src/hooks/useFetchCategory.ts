import { useState, useEffect } from "react"
import axios from "axios";
import { toast } from "react-toastify";

function useFetChcategory() {

    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                const res: any = await axios.get(`https://dummyjson.com/products/category-list`);
                setCategories(res.data);
            }
            catch (err) {
                toast.error("Something went wrong");
            }
            finally{
                setLoading(false);
            }
        }
        fetchCategories()
    }, [])

    return ({ categories, loading })
}

export default useFetChcategory;