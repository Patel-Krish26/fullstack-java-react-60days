import { useEffect, useState } from "react";
import { getProducts } from "../api/productService";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (err) {
                setError("Failed to load products");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <h2>⏳ Loading...</h2>;
    if (error) return <h2 style={{ color: "red" }}>❌ {error}</h2>;

    return (
        <div>
            <h2>🛍️ Products</h2>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {products.map((p) => (
                    <div
                        key={p.id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "10px",
                            width: "200px",
                            borderRadius: "10px",
                        }}
                    >
                        <img src={p.image} width="100%" height="150" />
                        <h4>{p.title.slice(0, 40)}...</h4>
                        <p>💲 {p.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;