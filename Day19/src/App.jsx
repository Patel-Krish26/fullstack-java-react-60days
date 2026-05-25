function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white flex items-center justify-center p-8">

            <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-xl p-8">

                {/* Header */}
                <div className="text-center mb-6">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                        🚀 Full-Stack Product Management System
                    </h1>

                    <p className="text-slate-400 text-lg mt-2">
                        Day 19 • React + Tailwind • Production Ready
                    </p>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-6">

                    <button className="px-6 py-3 bg-pink-600 hover:bg-pink-700 transition rounded-xl font-semibold">
                        View Products
                    </button>

                    <button className="px-6 py-3 border border-pink-500 text-pink-400 hover:bg-pink-950 transition rounded-xl font-semibold">
                        Add New Product
                    </button>

                </div>

                {/* Footer text */}
                <p className="text-slate-400 text-center text-sm">
                    You are now using the same core stack as top companies 🚀
                </p>

            </div>
        </div>
    );
}

export default App;