import { Heart } from "lucide-react";
import { Link } from 'react-router'
import CartIcon from "./CartPageComponents/Carticon";


function Header() {
    return (
        <header className="w-full shadow bg-blue-50">
            <div className="max-w-7xl mx-auto px-3 py-4 flex items-center justify-between">

                {/* <!-- Logo --> */}
                <a href="#" className="text-3xl font-bold text-gray-800">
                    ShopEase
                </a>

                {/* <!-- Navigation Links --> */}
                <nav className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
                    <Link to="/shop" className="text-gray-700 hover:text-blue-600">Shop</Link>
                    <Link to="#" className="text-gray-700 hover:text-blue-600">Contact</Link>
                </nav>

                {/* <!-- Icons Section --> */}
                <div className="flex items-center space-x-5">

                    {/* <!-- Wishlist Icon --> */}
                    <button className="relative">
                        <Heart className="w-6 h-6 text-gray-700 hover:text-blue-600" />
                    </button>

                    {/* <!-- Cart Icon with Counter --> */}
                    <Link to="/cartPage">
                        <CartIcon />
                    </Link>
                </div>
            </div>
        </header>
    )
}

export default Header;