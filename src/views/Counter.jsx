import React from "react";

export default function Counter() {
const [count, setCount] = React.useState(0);
const inc = () => setCount(c => c + 1);
const dec = () => setCount(c => Math.max(0, c - 1));
const reset = () => setCount(0);

return (
    <section className="panel">
        <h1>Counter</h1>
        <p className="muted">Use the buttons to increment the value up, down, or reset the value!</p>
        <div className="count" aria-live="polite">{count}</div>
        <div className="row">
        <button onClick={dec} disabled={count===0}>–1</button>
        <button onClick={reset}>Reset</button>
        <button onClick={inc}>+1</button>
        </div>
    </section>
);
}
