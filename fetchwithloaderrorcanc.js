
import { useState, useEffect } from "react";

function App() {
    // Stores API response
    const [users, setUsers] = useState([]);

    // Tracks whether API is loading
    const [loading, setLoading] = useState(true);

    // Stores error message
    const [error, setError] = useState("");

    useEffect(() => {

        // Controller used to cancel the API request
        const controller = new AbortController();

        async function fetchUsers() {
            try {
                setLoading(true);
                setError("");

                // Fetch data from API
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users",
                    { signal: controller.signal }
                );

                // Check for HTTP errors
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                // Convert response into JSON
                const data = await response.json();

                // Store users
                setUsers(data);

            } catch (err) {

                // Ignore errors caused by cancellation
                if (err.name !== "AbortError") {
                    setError(err.message);
                }

            } finally {

                // Stop loading only if request wasn't cancelled
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchUsers();

        // Cleanup: cancel request when component unmounts
        return () => {
            controller.abort();
        };

    }, []);

    // Loading state
    if (loading) return <h2>Loading...</h2>;

    // Error state
    if (error) return <h2>Error: {error}</h2>;

    // Display users
    return (
        <div>
            <h1>Users</h1>

            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}

export default App;
