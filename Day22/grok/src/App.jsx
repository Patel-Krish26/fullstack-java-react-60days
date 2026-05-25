import React, { useState, useEffect } from 'react';

function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) throw new Error('Failed to load users');

            const data = await response.json();
            setUsers(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Runs only once when component mounts
    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                        Day 22: useEffect
                    </h1>
                    <p className="text-zinc-400">Fetching Data with Loading & Error States</p>
                </div>

                <div className="flex justify-center mb-8">
                    <button
                        onClick={fetchUsers}
                        disabled={loading}
                        className="bg-pink-600 hover:bg-pink-700 disabled:bg-zinc-700 px-8 py-3 rounded-2xl font-medium transition-all"
                    >
                        {loading ? "Loading..." : "Refetch Users"}
                    </button>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-16 text-zinc-400 text-lg">
                        Loading users from API...
                    </div>
                )}

                {/* Error */}
                {error && !loading && (
                    <div className="bg-red-950 border border-red-600 text-red-300 p-8 rounded-3xl text-center">
                        ❌ Error: {error}<br />
                        Please try again.
                    </div>
                )}

                {/* User List */}
                {!loading && !error && users.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 text-center">
                            Fetched Users ({users.length})
                        </h2>

                        <div className="space-y-4">
                            {users.map((user) => (
                                <div
                                    key={user.id}
                                    className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-pink-500/50 transition-all"
                                >
                                    <h3 className="text-xl font-medium text-pink-400">{user.name}</h3>
                                    <p className="text-zinc-400 mt-1">{user.email}</p>
                                    <p className="text-sm text-zinc-500 mt-3">
                                        {user.company.name} • {user.address.city}
                                    </p>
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