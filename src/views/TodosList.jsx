import React from "react";
import { Link } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";

export default function TodosList() {
    const { todos, dispatch } = useTodos();
    const [title, setTitle] = React.useState("");

function add(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    dispatch({ type: "add", title: t });
    setTitle("");
}

    const remaining = todos.filter(t => !t.done).length;

return (
    <section className="panel">
    <h1>Todos</h1>
    <form onSubmit={add} className="row" style={{ marginTop: ".5rem" }}>
        <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Add a task…"
            aria-label="New task"
        />
        <button type="submit">Add</button>
    </form>
    <p className="muted" style={{ marginTop: ".5rem" }}>{remaining} remaining</p>

    <div style={{ display: "grid", gap: ".5rem", marginTop: "1rem" }}>
        {todos.length === 0 && <div className="panel">No tasks yet. Add one above.</div>}
        {todos.map(t => (
        <div key={t.id} className={"todo-item" + (t.done ? " done" : "")} style={itemStyle}>
            <input
                type="checkbox"
                checked={t.done}
                onChange={() => dispatch({ type: "toggle", id: t.id })}
                aria-label={`Toggle ${t.title}`}
            />
            <Link to={t.id} style={{ flex: 1, textDecoration: "none", color: "inherit" }}>
            {t.title}
            </Link>
            <button onClick={() => dispatch({ type: "remove", id: t.id })}>Delete</button>
        </div>
        ))}
    </div>
    </section>
);
}

const itemStyle = {
    display: "flex",
    alignItems: "center",
    gap: ".6rem",
    padding: ".5rem .6rem",
    border: "1px solid var(--border, #1f2937)",
    borderRadius: "0.15rem",
};
