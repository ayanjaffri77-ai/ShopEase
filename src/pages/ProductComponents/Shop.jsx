import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/productSlice";
import { addItems, removeItems } from "../../redux/slice";
import { Link } from "react-router";

export function ShopPage() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    const Productselector = useSelector((state) => state.products.items);

    const cartSelector = useSelector((state) => state.cart.items);




    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">

                {Productselector && Productselector?.products?.map(product => (
                    <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 mb-15">
                        <Link to={`/productDetails/${product.id}`} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 transition">Product Details</Link>
                        <img src={product.thumbnail} alt={product.title} className="w-full h-64 object-cover" />
                        <div className="p-5">
                            <h3 className="text-lg font-semibold text-gray-800">{product.title}</h3>
                            <p className="text-gray-600 text-sm mt-1">{product.description}</p>
                            <div className="flex items-center justify-between mt-4">
                                <span className="text-2xl font-bold text-indigo-600">${product.price}</span>
                            
                            {
                                cartSelector.find(items => items.id === product.id) ? <button onClick={() => dispatch(removeItems(product))} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-500 transition">
                                    Remove to Cart
                                </button> :
                                    <button onClick={() => dispatch(addItems(product))} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                                        Add to Cart
                                    </button>

                            }
                        </div>
                    </div>
                    </div>
                ))}

        </div >
        </>
    );
}

export default ShopPage;