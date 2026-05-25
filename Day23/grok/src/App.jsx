import React, { useState } from 'react';

function App() {
  // Form state - all fields in one object
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Electronics',
    inStock: true,
  });

  const [products, setProducts] = useState([]); // List of added products
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes (works for text, number, and select)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value, 
    });
      //console.log(typeof(name));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price) {
      alert("Name and Price are required!");
      return;
    }

    const newProduct = {
      id: Date.now(),
      ...formData,
      price: Number(formData.price),
    };

    setProducts([...products, newProduct]);
    setSubmitted(true);

    // Reset form after submit
    setFormData({
      name: '',
      price: '',
      category: 'Electronics',
      inStock: true,
    });

    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
            Day 23: Controlled Forms
          </h1>
          <p className="text-zinc-400">Add Product Form with Real-time State</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
          <div className="space-y-6">
            {/* Product Name */}
            <div>
              <label className="block text-sm text-zinc-400 mb-2">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-pink-500"
                placeholder="Wireless Headphones"
                required
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm text-zinc-400 mb-2">Price (₹)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-pink-500"
                placeholder="2999"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm text-zinc-400 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-pink-500"
              >
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Home">Home & Kitchen</option>
                <option value="Books">Books</option>
              </select>
            </div>

            {/* In Stock Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
                className="w-5 h-5 accent-pink-500"
              />
              <label className="text-zinc-300">In Stock</label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700 py-4 rounded-2xl font-medium text-lg transition-all active:scale-95"
            >
              Add Product
            </button>
          </div>
        </form>

        {/* Success Message */}
        {submitted && (
          <div className="mt-6 bg-green-900/30 border border-green-600 text-green-300 p-4 rounded-2xl text-center">
            ✅ Product added successfully!
          </div>
        )}

        {/* Display Added Products */}
        {products.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6 text-center">Added Products ({products.length})</h2>
            <div className="space-y-4">
              {products.map(product => (
                <div key={product.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-medium">{product.name}</h3>
                      <p className="text-pink-400 text-2xl font-bold">₹{product.price}</p>
                    </div>
                    <span className={`px-4 py-1 rounded-full text-sm ${product.inStock ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <p className="text-zinc-400 mt-3">{product.category}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;