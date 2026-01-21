import { useEffect, useState } from "react";

function DemoAPT() {

    type Product = {
        id?: number,
        title: string,
        price: number,
        category: string
    }

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products`);
                if (!res.ok) {
                    throw new Error('Somthing went wrong');
                }
                const data = await res.json();
                setProducts(data);
            }
            catch (err) {
                console.error(`Error Fetching data: `, err);
            }
        };

        fetchData();
    }, [])
    return (
        <div>
            <h2>Products</h2>
            <ul>
                {products.map((pro) => (
                    <li key={pro.id}>
                        {pro.title} - {pro.price}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default DemoAPT;