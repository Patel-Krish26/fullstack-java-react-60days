import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    if ( count < 0) {
        setCount(0)
    } 

    return (
        < div >
            <h2> Counter </h2>

            <h3>{count}</h3>
            <button onClick={() => setCount(count + 1)}> Inc </button>
            <button onClick={() => setCount(count - 1)}> Dec </button>



            {count>5 ? <p> High Value</p> : <p> keep going </p> }

        </div>
    );
}

export default Counter;