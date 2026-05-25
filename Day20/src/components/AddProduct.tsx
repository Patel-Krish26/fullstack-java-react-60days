import { useState } from "react";

// Props type
type Props = {
    onAdd: (product: { title: string; price: number }) => void;
};

function AddProduct({ onAdd }: Props) {

    // Local state for input fields
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");

    function handleAdd() {

        // Validation
        if (!title || !price) return;

        // Send data to parent (App)
        onAdd({
            title,
            price: Number(price)
        });

        // Clear inputs
        setTitle("");
        setPrice("");
    }

    return (
        <div className="flex gap-2 justify-center mt-4">

            {/* Title Input */}
            <input
                className="p-2"
                placeholder="Product name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            {/* Price Input */}
            <input
                className="p-2"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            {/* Add Button */}
            <button
                onClick={handleAdd}
                className="bg-pink-500 px-4"
            >
                Add
            </button>

        </div>
    );
}

export default AddProduct;