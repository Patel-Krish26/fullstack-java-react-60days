import { useEffect, useState } from "react";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("https://fakestoreapi.com/products");

                if (!res.ok) {
                    throw new Error("Failed to fetch data");
                }

                const data = await res.json();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Loading UI
    if (loading) return <h2>⏳ Loading products...</h2>;

    // Error UI
    if (error) return <h2 style={{ color: "red" }}>❌ {error}</h2>;

    return (
        <div>
            <h2>🛍️ Product List</h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "10px",
                            width: "200px",
                            borderRadius: "10px",
                        }}
                    >
                        <img
                            src={product.image}
                            alt={product.title}
                            style={{ width: "100px", height: "100px" }}
                        />

                        <h4>{product.title.slice(0, 40)}...</h4>

                        <p>💲 {product.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;