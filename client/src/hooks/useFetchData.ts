import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function useFetchData() {

    type Product = {
        id?: number,
        title: string,
        price: number,
        category: string
    }

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = () => {
            try {
                setLoading(true);
                const res: any = axios.get<Product>(`https://dummyjson.com/products`);
                setProducts(res.data || []);
                console.log(products);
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

    // useEffect(() => {
    //     const fetchData = async () => {
    //         try {
    //             const res = await fetch(`https://dummyjson.com/products`);
    //             if (!res.ok) {
    //                 throw new Error('Somthing went wrong');
    //             }
    //             const data = await res.json();
    //             setProducts(data);
    //         }
    //         catch (err) {
    //             console.error(`Error Fetching data: `, err);
    //         }
    //     };

    //     fetchData();
    // }, [])

    return ({ products, loading })
}

export default useFetchData;