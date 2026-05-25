import React, { useState } from 'react';

function App() {
    // Minimal state - just what we need
    const [count, setCount] = useState(0);
    const [showMessage, setShowMessage] = useState(true);

    // Simple functions
    const increase = () => setCount(count + 1);
    const decrease = () => setCount(count - 1);
    const reset = () => setCount(0);

    // Conditional logic (very common in real apps)
    const isEven = count % 2 === 0;
    const message = count > 5
        ? "Wow! High count 🔥"
        : count < 0
            ? "Negative count"
            : "Keep going!";

    return (
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">

                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                    Day 21: useState
                </h1>
                <p className="text-zinc-400 mb-10">Interactive Counter with Conditional Rendering</p>

                {/* Counter Display */}
                <div className="mb-10">
                    <div className="text-7xl font-bold mb-4 text-pink-400">{count}</div>
                    <p className="text-zinc-400 text-lg">{message}</p>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 justify-center mb-8">
                    <button
                        onClick={decrease}
                        className="bg-zinc-800 hover:bg-zinc-700 px-8 py-4 rounded-2xl text-2xl transition-all active:scale-95"
                    >
                        −
                    </button>

                    <button
                        onClick={increase}
                        className="bg-pink-600 hover:bg-pink-700 px-10 py-4 rounded-2xl text-2xl font-medium transition-all active:scale-95"
                    >
                        +
                    </button>
                </div>

                <button
                    onClick={reset}
                    className="bg-zinc-700 hover:bg-zinc-600 px-8 py-3 rounded-2xl text-sm mb-10 transition-all"
                >
                    Reset Count
                </button>

                {/* Conditional Rendering Example */}
                <div className="pt-8 border-t border-zinc-800">
                    <button
                        onClick={() => setShowMessage(!showMessage)}
                        className="bg-zinc-800 hover:bg-zinc-700 px-6 py-3 rounded-2xl text-sm transition-all mb-4"
                    >
                        {showMessage ? "Hide Message" : "Show Special Message"}
                    </button>

                    {showMessage && (
                        <div className="bg-zinc-800 border border-pink-500/30 rounded-2xl p-6 text-pink-300">
                            This text appears only when showMessage is true.<br />
                            This is <strong>conditional rendering</strong> – very important in real apps!
                        </div>
                    )}
                </div>

                <div className="mt-12 text-xs text-zinc-500">
                    Count is {isEven ? "Even" : "Odd"} • State updates trigger re-render
                </div>
            </div>
        </div>
    );
}

export default App;