import { useState, useEffect } from "react"
import axios from "axios";
import { toast } from "react-toastify";

function useFetChcategory() {

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = () => {
            try {
                const res: any = axios.get(`https://dummyjson.com/products/category-list`);
                setCategories(res.data || []);
                console.log(categories);
            }
            catch (err) {
                toast.error("Something went wrong");
            }
        }
        fetchCategories()
    }, [])

    return ({ categories })
}

export default useFetChcategory;