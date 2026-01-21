import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function useFetchProductById({ id }: { id: Number }) {

    type Product = {
        id?: number,
        title: string,
        price: number,
        category: string
    }

    const [product, setProduct] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res: any = await axios.get<Product>(`https://dummyjson.com/products/${id}`);
                setProduct(res.data || []);
            }
            catch (err) {
                toast.error("Something went wrong");
            }
            finally {
                setLoading(false);
            }
        }

        fetchData()
    }, [id])

    return ({ product, loading })
}

export default useFetchProductById;
