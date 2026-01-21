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
        if(!name){
            setCategory([]);
            return
        }
        const fetchData = async () => {
            try {
                setLoading(true);
                const res: any = await axios.get(`https://dummyjson.com/products/category/${name}`);
                setCategory(res.data.products || []);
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