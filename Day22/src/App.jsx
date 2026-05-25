//import { useEffect, useState } from "react";
//import Header from "./components/Header";
//import Card from "./components/Card";

//type Product = {
//    id: number;
//    title: string;
//    price: number;
//};

//function App() {

//    // ===============================
//    // STATE
//    // ===============================
//    const [products, setProducts] = useState < Product[] > ([]);
//    const [loading, setLoading] = useState(false);
//    const [error, setError] = useState("");

//    // ===============================
//    // FETCH DATA (SIDE EFFECT)
//    // ===============================
//    useEffect(() => {

//        async function fetchProducts() {
//            try {
//                setLoading(true); // start loading
//                setError("");     // clear old errors

//                // API call
//                const res = await fetch("https://fakestoreapi.com/products");

//                // check error
//                if (!res.ok) {
//                    throw new Error("Failed to fetch products");
//                }

//                const data = await res.json();

//                // update state
//                setProducts(data);

//            } catch (err: any) {
//                setError(err.message);
//            } finally {
//                setLoading(false); // stop loading
//            }
//        }

//        fetchProducts();

//    }, []); // run only once


//    // ===============================
//    // UI
//    // ===============================
//    return (
//        <div className="bg-black min-h-screen text-white">

//            <Header />

//            {/* Loading */}
//            {loading && <p className="text-center mt-4">Loading...</p>}

//            {/* Error */}
//            {error && <p className="text-red-500 text-center">{error}</p>}

//            {/* Product List */}
//            <div className="flex flex-wrap justify-center mt-6">

//                {products.map(p => (
//                    <Card key={p.id} title={p.title} price={p.price} />
//                ))}

//            </div>

//        </div>
//    );
//}

//export default App;













import ProductList from "./components/ProductList";

function App() {
    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>🚀 Day 22 - API Fetching with useEffect</h1>

            <ProductList />
        </div>
    );
}

export default App;