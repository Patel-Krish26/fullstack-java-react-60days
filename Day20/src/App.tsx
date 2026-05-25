import { useState } from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import AddProduct from "./components/AddProduct";

function App() {

    // MAIN STATE (IMPORTANT)
    const [products, setProducts] = useState([
        { id: 1, title: "Phone", price: 20000 }
    ]);

    // Add product function
    function handleAdd(product: { title: string; price: number }) {

        const newProduct = {
            id: Date.now(),
            ...product
        };

        // IMMUTABILITY (VERY IMPORTANT)
        setProducts([...products, newProduct]);
    }

    return (
        <div className="bg-black min-h-screen">

            <Header />

            {/* Add Product */}
            <AddProduct onAdd={handleAdd} />

            {/* Product List */}
            <div className="flex flex-wrap justify-center mt-6">

                {products.map(p => (
                    <Card key={p.id} title={p.title} price={p.price} />
                ))}

            </div>

        </div>
    );
}

export default App;