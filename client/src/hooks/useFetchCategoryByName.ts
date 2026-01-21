import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function useFetchCategoryByName({ name }: { name: string }) {

    type Product = {
        id?: number,
        title: string,
        price: number,
        category: string
    }
    const [category, setCategory] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = () => {
            try {
                setLoading(true);
                const res: any = axios.get<Product>(`https://dummyjson.com/products/category/${name}`);
                setCategory(res.data || []);
            }
            catch (err) {
                toast.error("Something went wrong");
            }
            finally {
                setLoading(false);
            }
        }
        fetchData()
    }, [name])

    return ({ category, loading })
}

export default useFetchCategoryByName;