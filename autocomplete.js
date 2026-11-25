
import { useState, useEffect } from "react";

// List of available languages
const languages = ["Java", "JavaScript", "Python", "C++"];

function Autocomplete() {

    // Stores whatever the user types
    const [query, setQuery] = useState("");

    // Stores the matching suggestions
    const [suggestions, setSuggestions] = useState([]);

    // Runs whenever the query changes
    useEffect(() => {

        // If input is empty, clear suggestions
        if (!query) {
            setSuggestions([]);
            return;
        }

        // Filter languages that start with the entered text
        const filtered = languages.filter(item =>
            item.toLowerCase().startsWith(query.toLowerCase())
        );

        // Update suggestions with matching results
        setSuggestions(filtered);

    }, [query]); // Dependency: run effect when query changes

    return (
        <div>

            {/* Input field controlled by React state */}
            <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search language..."
            />

            {/* Display matching suggestions */}
            <div className="suggestions">

                {suggestions.map((item, index) => (

                    // Each suggestion is clickable
                    <div
                        key={index}
                        onClick={() => setQuery(item)}
                    >
                        {item}
                    </div>

                ))}

            </div>
        </div>
    );
}

export default Autocomplete;
