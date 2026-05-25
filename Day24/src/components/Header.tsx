import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="bg-black p-4 flex justify-center gap-6">

            <Link to="/" className="text-pink-500">Home</Link>
            <Link to="/products" className="text-white">Products</Link>

        </header>
    );
}

export default Header;