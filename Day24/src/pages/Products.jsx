import { Link } from "react-router-dom";

const dummyProducts = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Headphones" },
];

function Products() {
    return (
        <div>
            <h2>🛍️ Products</h2>

            {dummyProducts.map((p) => (
                <div key={p.id}>
                    <Link to={`/product/${p.id}`}>{p.name}</Link>
                </div>
            ))}
        </div>
    );
}

export default Products;