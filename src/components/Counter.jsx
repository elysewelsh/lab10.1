import {useState, useEffect } from 'react'

function Counter () {
    const [counter, setCounter] = useState(0);
    const [step, setStep] = useState(1);


    // useEffect = (() => {

    // }, []);

    return (
        <div>
        <h1>{counter}</h1>
        <button onClick={() => setCounter(Number(counter) + Number(step))}>Increment</button>
        <button onClick={() => setCounter(counter - step)}>Decrement</button>
        <button id="reset"></button>
        <input type="number" onChange={(e) => setStep(e.target.value)}/>
        </div>
    )
}
export default Counter