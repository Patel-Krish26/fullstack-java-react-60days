import { useState } from "react";

function ProductForm() {
    // Form state
    const [form, setForm] = useState({
        title: "",
        price: "",
        image: "",
    });

    // Error state
    const [errors, setErrors] = useState({});

    // Store products
    const [products, setProducts] = useState([]);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value,
        });
    };

    // Validate form
    const validate = () => {
        let newErrors = {};

        if (!form.title.trim()) {
            newErrors.title = "Title is required";
        }

        if (!form.price || form.price <= 0) {
            newErrors.price = "Price must be greater than 0";
        }

        if (!form.image.trim()) {
            newErrors.image = "Image URL is required";
        }

        return newErrors;
    };

    // Handle submit
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // Add product
        const newProduct = {
            id: Date.now(),
            ...form,
        };

        setProducts([...products, newProduct]);

        // Reset form
        setForm({
            title: "",
            price: "",
            image: "",
        });

        setErrors({});
    };

    return (
        <div>
            <h2>➕ Add Product</h2>

            <form onSubmit={handleSubmit}>
                {/* Title */}
                <div>
                    <input
                        type="text"
                        name="title"
                        placeholder="Product Title"
                        value={form.title}
                        onChange={handleChange}
                    />
                    <p style={{ color: "red" }}>{errors.title}</p>
                </div>

                {/* Price */}
                <div>
                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={form.price}
                        onChange={handleChange}
                    />
                    <p style={{ color: "red" }}>{errors.price}</p>
                </div>

                {/* Image */}
                <div>
                    <input
                        type="text"
                        name="image"
                        placeholder="Image URL"
                        value={form.image}
                        onChange={handleChange}
                    />
                    <p style={{ color: "red" }}>{errors.image}</p>
                </div>

                <button type="submit">Add Product</button>
            </form>

            <hr />

            {/* Product List */}
            <h2>📦 Products</h2>

            {products.length === 0 ? (
                <p>No products added</p>
            ) : (
                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                    {products.map((p) => (
                        <div
                            key={p.id}
                            style={{
                                border: "1px solid #ddd",
                                padding: "10px",
                                width: "200px",
                            }}
                        >
                            <img src={p.image} width="100%" />
                            <h4>{p.title}</h4>
                            <p>💲 {p.price}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductForm;