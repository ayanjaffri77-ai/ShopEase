
import { Trash2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { clearAllItems, removeItems } from "../../redux/slice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [cartQuantity, setCartQuantity] = useState(cartItems);
  const navigate = useNavigate();

  const itemsRemove = (item) => {
    dispatch(removeItems(item));
  };

  useEffect(() => {
    setCartQuantity(cartItems);
  }, [cartItems]);


  const totalPrice = cartQuantity.reduce((sum, items) => items.quantity ? sum + (items.price * items.quantity) : sum + items.price, 0);


  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cardTempItem = cartItems.map((item) => {
      return item.id === id ? { ...item, quantity } : item
    });

    setCartQuantity(cardTempItem);
  }

  const handlePlaceOrder = () => {
    localStorage.clear();
    dispatch(clearAllItems());
    alert("Order Placed Successfully!");
    navigate("/");
  }


  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div>
        <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>
        <span className="px-5 mb-6">{cartQuantity.length} items in cart</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* LEFT SIDE – CART ITEMS */}
        <div className="lg:col-span-2 space-y-4">

          {cartQuantity.length === 0 ? <p className="text-3xl font-bold mb-6">Your Cart Is Empty</p> : cartQuantity.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white shadow-md rounded-xl p-5 gap-4 border"
            >
              <img
                src={item.thumbnail}
                className="w-28 h-28 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.title}</h2>

                <div className="flex items-center gap-3 mt-1">
                  <span className="text-blue-600 font-bold text-xl">
                    ${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}
                  </span>
                </div>

                {/* Quantity controls */}
                <div className="flex items-center gap-3 mt-3">
                  <input onChange={(e) => manageQuantity(item.id, e.target.value)} type="number" min="1" defaultValue="1" className="w-16 px-2 py-1 border rounded-md text-center" />
                </div>
              </div>

              {/* REMOVE BUTTON */}
              <button onClick={() => itemsRemove(item)} className="text-red-600 hover:text-red-800">
                <Trash2 size={22} />
              </button>
            </div>
          ))}

        </div>

        {/* RIGHT SIDE – TOTAL SECTION */}
        <div className="bg-white shadow-lg rounded-xl p-6 border h-fit">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

          <div className="flex justify-between text-lg mb-2">
            <span>Subtotal</span>
            <span>${(totalPrice).toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-lg mb-2">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between text-xl font-bold mb-4">
            <span>Total</span>
            <span>${(totalPrice).toFixed(2)}</span>
          </div>

          <button onClick={() => handlePlaceOrder()} className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg hover:bg-blue-700 transition">
            Proceed to Checkout
          </button>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
