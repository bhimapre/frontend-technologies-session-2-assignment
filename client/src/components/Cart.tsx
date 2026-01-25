import { Minus, Plus, Trash2 } from "lucide-react"
import { useContext, useEffect } from "react";
import { CartContext } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {

    const cartData = useContext(CartContext);
    if (!cartData) return null;

    const navigate = useNavigate();

    const { cart, incrementQuantity, decrementQuantity, removeProductFromCart, totalItems, totalPrice } = cartData;

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    })

    return (
        <>
            {cart.length === 0 ? (<p className="text-center text-gray-500">Cart is Empty Move to Product Page</p>) :
                (cart.map((item) => (
                    <div key={item.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:p-6">
                        <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
                            <div className="flex items-center justify-between md:order-3 md:justify-end">
                                <div className="flex items-center">
                                    <button
                                        type="button"
                                        onClick={() => decrementQuantity(item.id)}
                                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100">
                                        <Minus className="h-2.5 w-2.5 text-gray-900 " />
                                    </button>
                                    <input type="text" className="w-10 shrink-0 border-0 bg-transparent text-center text-sm font-medium text-gray-900 focus:outline-none focus:ring-0 " value={item.stock} />
                                    <button
                                        type="button"
                                        onClick={() => incrementQuantity(item.id)}
                                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100">
                                        <Plus className="h-2.5 w-2.5 text-gray-900 " />
                                    </button>
                                </div>
                                <div className="text-end md:order-4 md:w-32">
                                    <p className="text-base font-bold text-gray-900">$ {item.price}</p>
                                </div>
                            </div>
                            <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                                <a className="text-base font-medium text-gray-900">{item.title}</a>
                            </div>
                            <button onClick={() => removeProductFromCart(item.id)}><Trash2 className="text-red-500" /></button>
                        </div>
                    </div>
                )))
            }

            {cart.length > 0 && (<>

                <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-700">Total Items</p>
                        <p className="text-sm font-bold text-gray-800">{totalItems}</p>
                    </div>
                </div>
                <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-700">Total Price</p>
                        <p className="text-sm font-bold text-gray-800">$ {totalPrice.toFixed(2)}</p>
                    </div>
                </div>
                <button className="text-white bg-blue-800 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 flex items-end font-medium rounded-base text-sm px-4 py-2 text-center" onClick={() => navigate("/checkout")}>Check OUT</button>
            </>
            )}
        </>
    )
}

export default Cart;