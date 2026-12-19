import { use, useState } from "react";

function CountLog() {
    const [count, setCount] = useState(0)
    const [log, setLog] = useState([]);

    function handleClick() {
        setCount(count + 1)
        setLog(l => [...l, `Новое значение ${count + 1}`])
    }

    return (
        <>
            <button onClick={handleClick}>
                click
            </button>
            <h3>{log.join(', ')}</h3>
        </>
    )
}

export default CountLog