import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

// Simple API Service Layer
const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 5000,
});

const apiService = {
    getUsers: () => api.get('/users'),
    getPosts: () => api.get('/posts'),
};

// Home Page
function Home() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-8">
            <div className="text-center max-w-md">
                <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                    API Service Layer Ready
                </h1>
                <p className="text-zinc-400 text-lg">Day 25 • Clean Axios Setup</p>
            </div>
        </div>
    );
}

// Products Page with API Call
// Products Page with API Call
function Products() {
    interface User {           // ← Define the shape of data from jsonplaceholder /users
        id: number;
        name: string;
        email: string;
        // you can add more fields if needed: username, phone, etc.
    }

    const [products, setProducts] = useState<User[]>([]);   // ← Explicit type
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null); // ← Allow string or null

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);                    // reset error
                const response = await apiService.getUsers();
                setProducts(response.data.slice(0, 6));
            } catch (err: any) {
                setError('Failed to load products');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-center">Products</h1>

                {loading && <div className="text-center py-20 text-zinc-400">Loading products...</div>}

                {error && <div className="text-red-400 text-center py-10">{error}</div>}

                {!loading && !error && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map((item) => (
                            <div
                                key={item.id}
                                className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl hover:border-pink-500/50 transition-all"
                            >
                                <div className="h-40 bg-zinc-800 rounded-2xl mb-6 flex items-center justify-center text-4xl">
                                    📦
                                </div>
                                <h3 className="font-medium text-lg mb-2 text-pink-400">{item.name}</h3>
                                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{item.email}</p>
                                <button className="w-full bg-pink-600 hover:bg-pink-700 py-3 rounded-2xl text-sm font-medium transition-all">
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// Cart Page
function Cart() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-20">
                    <p className="text-3xl mb-4">🛒 Cart is Empty</p>
                    <p className="text-zinc-400">Products from API will appear here soon</p>
                </div>
            </div>
        </div>
    );
}

// Navbar
function Navbar() {
    const location = useLocation();
    return (
        <nav className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50">
            <div className="max-w-5xl mx-auto px-8 py-5 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-pink-400">ProductStore</Link>
                <div className="flex gap-8 text-sm font-medium">
                    <Link
                        to="/"
                        className={location.pathname === '/' ? 'text-pink-400' : 'text-zinc-400 hover:text-pink-400'}
                    >
                        Home
                    </Link>
                    <Link
                        to="/products"
                        className={location.pathname === '/products' ? 'text-pink-400' : 'text-zinc-400 hover:text-pink-400'}
                    >
                        Products
                    </Link>
                    <Link
                        to="/cart"
                        className={location.pathname === '/cart' ? 'text-pink-400' : 'text-zinc-400 hover:text-pink-400'}
                    >
                        Cart
                    </Link>
                </div>
            </div>
        </nav>
    );
}

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
            </Routes>
        </>
    );
}

export default App;