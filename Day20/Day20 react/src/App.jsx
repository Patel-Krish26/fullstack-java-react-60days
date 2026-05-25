import Header from "./components/Header";
import Card from "./components/Card";

function App() {

    // Product data (STATE later)
    const products = [
        { id: 1, title: "iPhone", price: 80000 },
        { id: 2, title: "Laptop", price: 60000 },
        { id: 3, title: "Headphones", price: 3000 }
    ];

    return (
        <div className="bg-black min-h-screen">

            {/* Header */}
            <Header />

            {/* Product List */}
            <div className="flex flex-wrap justify-center mt-6">

                {products.map(product => (
                    <Card
                        key={product.id}
                        title={product.title}
                        price={product.price}
                    />
                ))}

            </div>

        </div>
    );
}

export default App;