import { ShoppingBag } from "lucide-react";
import { useSelector } from "react-redux";

export default function CartIcon() {

// const selector = useSelector((state)=>state.cart.value);
const cartSelector = useSelector((state)=>state.cart.items);
// console.log(cartSelector);

    return (
        <>
            <button className="relative">
                <ShoppingBag className="w-6 h-6 text-gray-700 hover:text-blue-600"/>

                {/* <!-- Badge --> */}
                <span className="absolute -top-2 -right-2 bg-red-600 text-white 
                     text-xs w-5 h-5 rounded-full flex items-center 
                     justify-center">
                    {cartSelector.length}
                </span>
            </button>
        </>
    )
}