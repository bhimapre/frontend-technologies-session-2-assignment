import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type Product = {
    id: number,
    title: string,
    price: number,
    category: string
}

function useFetchData() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res: any = await axios.get<Product>(`https://dummyjson.com/products`);
                setProducts(res.data.products || []);
            }
            catch (err) {
                toast.error("Something went wrong");
            }
            finally {
                setLoading(false);
            }
        }
        fetchData()
    }, [])

    return ({ products, loading })
}

export default useFetchData;