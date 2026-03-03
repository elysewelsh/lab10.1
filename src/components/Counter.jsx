import {useState, useEffect } from 'react'

function Counter () {
    const [counter, setCounter] = useState(0);
    const [step, setStep] = useState(1);
    const [history, setHistory] = useState([]);


    useEffect (() => {
        const handleKey = (e) => {
            if (e.key === "ArrowUp") {
                setCounter(prev => prev + step);
            }
            else if (e.key === "ArrowDown") {
                setCounter(prev => prev - step);
            }
        };
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("keydown", handleKey);
        };

    }, [step]);

    const handleChange = (newCount) => {
        setCounter(newCount);
        setHistory(prevHistory => [...prevHistory, newCount]);

    };

    return (
        <>
        <div>
        <h1>{counter}</h1>
        <button onClick={() => handleChange(counter + step)}>Increment</button>
        <button onClick={() => handleChange(counter - step)}>Decrement</button>
        <button onClick={() => {
            setCounter(0);
            setHistory([]);
        }}>Reset</button>
        <input type="number" onChange={(e) => setStep(Number(e.target.value))}/>
        </div>
        <>
        Count History: {history}
        </>
        </>
    )
}
export default Counter