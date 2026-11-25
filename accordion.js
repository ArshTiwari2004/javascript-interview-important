
import { useState } from "react";

function Accordion() {

    // Stores the index of the currently open item
    const [activeIndex, setActiveIndex] = useState(null);

    const questions = [
        {
            question: "What is React?",
            answer: "React is a JavaScript library."
        },
        {
            question: "What is useState?",
            answer: "useState manages component state."
        },
        {
            question: "What is useEffect?",
            answer: "useEffect handles side effects."
        }
    ];

    // Opens or closes an accordion item
    function handleClick(index) {

        // If already open, close it; otherwise open clicked item
        setActiveIndex(activeIndex === index ? null : index);
    }

    return (
        <div>
            {questions.map((item, index) => (

                <div key={index}>

                    {/* Clickable question */}
                    <h3 onClick={() => handleClick(index)}>
                        {item.question}
                    </h3>

                    {/* Show answer only when this item is active */}
                    {activeIndex === index && (
                        <p>{item.answer}</p>
                    )}

                </div>
            ))}
        </div>
    );
}

export default Accordion;
